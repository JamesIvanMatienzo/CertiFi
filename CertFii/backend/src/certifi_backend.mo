import Array "mo:base/Array";
import Buffer "mo:base/Buffer";
import HashMap "mo:base/HashMap";
import Iter "mo:base/Iter";
import Nat "mo:base/Nat";
import Option "mo:base/Option";
import Principal "mo:base/Principal";
import Text "mo:base/Text";
import Time "mo:base/Time";

actor CertifiBackend {
    // Types
    type FileDetails = {
        fileName: Text;
        fileHash: Text;
        uploadTime: Int;
        fileContent: [Nat8];
        institutionId: Text;
    };

    // State
    private stable var fileCounter: Nat = 0;
    private var files = HashMap.HashMap<Nat, FileDetails>(0, Nat.equal, Nat.hash);

    // Upload file
    public shared(msg) func uploadFile(
        fileName: Text,
        fileContent: [Nat8],
        institutionId: Text,
        fileHash: Text
    ) : async { fileId: Nat } {
        let caller = Principal.toText(msg.caller);
        
        let fileId = fileCounter;
        fileCounter += 1;

        let fileDetails: FileDetails = {
            fileName = fileName;
            fileHash = fileHash;
            uploadTime = Time.now();
            fileContent = fileContent;
            institutionId = institutionId;
        };

        files.put(fileId, fileDetails);

        return {
            fileId = fileId;
        };
    };

    // Get file details
    public query func getFileDetails(fileId: Nat) : async ?FileDetails {
        return files.get(fileId);
    };

    // Get all files for an institution
    public query func getInstitutionFiles(institutionId: Text) : async [FileDetails] {
        let institutionFiles = Buffer.Buffer<FileDetails>(0);
        
        for ((_, file) in files.entries()) {
            if (file.institutionId == institutionId) {
                institutionFiles.add(file);
            };
        };

        return Buffer.toArray(institutionFiles);
    };

    // Download file
    public query func downloadFile(fileId: Nat) : async ?[Nat8] {
        switch (files.get(fileId)) {
            case (?file) {
                return ?file.fileContent;
            };
            case null {
                return null;
            };
        };
    };

    // Delete file
    public shared(msg) func deleteFile(fileId: Nat) : async Bool {
        let caller = Principal.toText(msg.caller);
        
        switch (files.get(fileId)) {
            case (?file) {
                if (file.institutionId == caller) {
                    files.delete(fileId);
                    return true;
                };
                return false;
            };
            case null {
                return false;
            };
        };
    };
} 