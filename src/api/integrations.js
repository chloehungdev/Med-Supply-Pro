// Local no-op stubs so the app runs without Base44.
// Replace these with real integrations later (HubSpot/Zoho/email service/etc).

export const Core = {};

// Example helpers that UI might call:
export const SendEmail = async (_payload) => ({ ok: true });
export const UploadFile = async (_file) => ({ ok: true, url: "" });
export const UploadPrivateFile = async (_file) => ({ ok: true, url: "" });
export const GenerateImage = async (_prompt) => ({ ok: true, url: "" });
export const CreateFileSignedUrl = async (_name) => ({ ok: true, url: "" });
export const ExtractDataFromUploadedFile = async (_file) => ({ ok: true, data: {} });
export const InvokeLLM = async (_args) => ({ ok: true, data: null });