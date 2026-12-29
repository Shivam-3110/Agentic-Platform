import { getMimeType, sanitizeFilenameWithExtension } from "../../data/assets.js";
import { fileModel } from "../models/FileRecord.model.js";

export async function readPrivateFile(fileRecord) {
    try {
        if(!fileRecord) throw new Error("file record is required");
        if(fileRecord.data && Buffer.isBuffer(fileRecord.data)){
            return fileRecord.data;
        }
        const doc = await fileModel.findById(fileRecord._id).select("+data");
        if(!doc?.data) throw new Error ("File content not found in database");
        return doc.data;
    } catch (error) {
        console.log(error);
    }
}

export async function deletePrivateFile(fileRecord){
    if(!fileRecord?._id) return ;
    await fileModel.deleteOne({
        _id:fileRecord._id
    })
}

export async function savePrivateFile({userId,taskId = null , botId = null,originalName,buffer,mimeType,format}){
   if(!buffer || !Buffer.isBuffer(buffer)){
    throw new Error("A valid file buffer is required.");
   }

   const {safeName, format:resolvedFormat} = sanitizeFilenameWithExtension(originalName,format || "txt");

   return fileModel.create({
      userId,
      taskId,
      botId,
      originalName:safeName,
      mimeType:mimeType|| getMimeType(safeName)
   })


}