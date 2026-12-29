import { fileModel } from '../models/FileRecord.model.js';
import '../models/Task.model.js';
import { readPrivateFile } from '../services/StorageService.js';

export async function listFiles(req, res) {
  try {
    const userId = req.user?._id ?? req.user?.id;

    if (!userId) {
      return res.status(401).json({ error: 'Authentication required.' });
    }

    const query = { userId };
    const format = typeof req.query?.format === 'string'
      ? req.query.format.trim().toLowerCase()
      : '';

    if (format && format !== 'all') {
      query.format = format;
    }

    const files = await fileModel
      .find(query)
      .select('-data')
      .sort({ createdAt: -1 })
      .limit(200)
      .populate("taskId","title")
      .lean();

    return res.status(200).json({ files });
  } catch (error) {
    console.error('Failed to list files:', error);
    return res.status(500).json({ error: 'Failed to list files.' });
  }
}

function buildContentDisposition(filename, inline) {
  const disposition = inline ? "inline" : "attachment";
  const encoded = encodeURIComponent(filename.trim());
  return `${disposition}; filename="${encoded}"; filename*=UTF-8''${encoded}`;
}

export async function downloadFile(req,res){
  try {
    const fileRecord = await fileModel.findOne({_id:req.params.id,userId:req.user._id});
    if(!fileRecord) return res.status(404).json({error:"file not found"});

    const buffer = await readPrivateFile(fileRecord);
    const inline = req.query?.inline === "1";
    const downloadName = fileRecord.originalName || `file.${fileRecord.format || "text"}`;
    res.set({
      "Content-Type": fileRecord.mimeType || "application/octet-stream",
      "Content-Length": buffer.length,
      "Content-Disposition":buildContentDisposition(downloadName,inline),
      "X-Content-Type-Options":"nosniff",
    }).send(buffer);
  } catch (error) {
    if (error?.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid file ID.' });
    }
    console.error('Failed to download file:', error);
    return res.status(500).json({ error: 'Failed to download file.' });
  }
}

export async function deleteFile(req, res) {
  try {
    const userId = req.user?._id ?? req.user?.id;
    const fileId = req.params?.fileId ?? req.params?.id;

    if (!userId) {
      return res.status(401).json({ error: 'Authentication required.' });
    }

    if (!fileId) {
      return res.status(400).json({ error: 'File ID is required.' });
    }

    const deleted = await fileModel.findOneAndDelete({
      _id: fileId,
      userId,
    });

    if (!deleted) {
      return res.status(404).json({ error: 'File not found.' });
    }

    return res.status(200).json({ ok: true });
  } catch (error) {
    if (error?.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid file ID.' });
    }

    console.error('Failed to delete file:', error);
    return res.status(500).json({ error: 'Failed to delete file.' });
  }
}

