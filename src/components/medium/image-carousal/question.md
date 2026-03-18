# Image Carousel — Problem Statement

Implement an image carousel component with the following requirements:

- Accept a list of image objects, each having `src` and `alt` fields.
- Display **one image at a time**, based on the current active index.
- Provide **Previous** and **Next** buttons to navigate manually:
  - Previous cycles to the last image when on the first.
  - Next cycles to the first image when on the last.
- Show pagination indicators (dots/circles) for each image:
  - Display as many page buttons as images.
  - Highlight the current active indicator.
  - Clicking a page button should move to that image.
- The component should handle the case when there are **no images**: display a fallback like `No images available.`
- Maintain state internally for the active image index.
