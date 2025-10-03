import React from "react";

const MyImage = ({ imgs }) => {
  // Handle both cases: FakeStoreAPI (string) or custom API (array of objects)
  let imageList = [];

  if (typeof imgs === "string") {
    // FakeStoreAPI returns a single image string
    imageList = [{ url: imgs }];
  } else if (Array.isArray(imgs)) {
    // Your custom API returns an array (with url field)
    imageList = imgs.map((img) =>
      typeof img === "string" ? { url: img } : img
    );
  }

  return (
    <div className="my-image-container">
      <img
        src={imageList[0]?.url}
        alt="product"
        style={{
          width: "300px",
          height: "300px",
          objectFit: "contain",
        }}
      />
    </div>
  );
};

export default MyImage;
