import React, { useState, useRef } from 'react';



export const fetchVideoData = async (inputUrl) => {
  if (!inputUrl) {
    throw new Error("No hay URL proporcionada");
  }

  const url = `https://popular-mab-peru-luxury-c51d953b.cloud.mistral.run/api/download?url=${encodeURIComponent(inputUrl)}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      return "";
    }

    const data = await response.json();
    return data;
  } catch (error) {
    throw error;
  }
};
