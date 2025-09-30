import { useState } from "react";
import axios from "axios";

export default function UploadSingle() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [url, setUrl] = useState<string>("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setPreview(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleUpload = async () => {
    if (!file) return alert("Chọn 1 file trước đã!");

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "YOUR_UPLOAD_PRESET"); 

    try {
      const res = await axios.post(
        "https://api.cloudinary.com/v1_1/YOUR_CLOUD_NAME/image/upload",
        formData
      );
      setUrl(res.data.secure_url);
    } catch (err) {
      console.error(err);
      alert("Upload thất bại!");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <input type="file" onChange={handleFileChange} />
      <button onClick={handleUpload}>Upload</button>

      {preview && (
        <div style={{ marginTop: "10px" }}>
          <img src={preview} alt="preview" width={200} />
        </div>
      )}

      {url && (
        <div style={{ marginTop: "10px" }}>
          <h4>Ảnh đã upload:</h4>
          <img src={url} alt="uploaded" width={200} />
        </div>
      )}
    </div>
  );
}
