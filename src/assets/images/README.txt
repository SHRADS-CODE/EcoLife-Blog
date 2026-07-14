This project currently loads nature images from Unsplash URLs
(set in src/data/blogs.js) so it works out of the box with no
extra downloads.

If you'd like to use your own local images instead:

1. Drop your image files in this folder, e.g.:
   - climate.jpg
   - recycling.jpg
   - sustainable.jpg
   - gardening.jpg
   - wildlife.jpg

2. In src/data/blogs.js, add an import at the top for each image:
   import climateImg from '../assets/images/climate.jpg'

3. Replace the "image" field for that blog entry with the
   imported variable instead of the Unsplash URL:
   image: climateImg,

That's it - Vite will bundle the local image automatically.
