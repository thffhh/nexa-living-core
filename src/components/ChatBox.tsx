import React, { useRef } from 'react';
import { uploadFile } from '../services/uploadService';

export const ChatBox = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const filePath = await uploadFile(file as unknown as File);
      console.log('File uploaded successfully:', filePath);
    } catch (error) {
      console.error('Error uploading file:', error);
    }
  };

  return (
    <div className="chat-box">
      <input
        type="file"
        ref={fileInputRef}
        style={{ display: 'none' }}
        onChange={handleFileChange}
      />
      <button onClick={() => fileInputRef.current?.click()}>Attach File</button>
      <input type="text" placeholder="Type a message..." />
    </div>
  );
};