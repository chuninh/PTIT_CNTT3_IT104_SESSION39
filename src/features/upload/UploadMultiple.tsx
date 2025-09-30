import { useState } from "react";
import axios from "axios";

export default function UploadMultiple() {
  const [files, setFiles] = useState<File[]>([]);
  const [urls, setUrls] = useState<string[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const handleUpload = async () => {
    const uploadPromises = files.map(async (file) => {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "YOUR_UPLOAD_PRESET");

      const res = await axios.post(
        "https://api.cloudinary.com/v1_1/YOUR_CLOUD_NAME/image/upload",
        formData
      );
      return res.data.secure_url;
    });

    const results = await Promise.all(uploadPromises);
    setUrls(results);
  };

  return (
    <div>
      <h3>Upload nhiều ảnh</h3>
      <input type="file" multiple onChange={handleFileChange} />
      <button onClick={handleUpload}>Upload</button>

      <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
        {urls.map((url, i) => (
          <img key={i} src={url} alt="uploaded" width={150} />
        ))}
      </div>
    </div>
  );
}
