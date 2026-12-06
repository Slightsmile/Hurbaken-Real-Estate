"use client";

import { Toaster as Sonner } from "sonner";

function Toaster() {
  return (
    <Sonner
      position="bottom-right"
      toastOptions={{
        style: {
          background: "#173b32",
          color: "#f4f0e7",
          border: "1px solid #102a24",
          borderRadius: "2px",
        },
      }}
    />
  );
}

export { Toaster };
