// Edit this file to add or change what each QR code displays.
// Each QR code uses a unique ID in the page URL, for example: ?id=001
window.QR_SITE_CONFIG = {
  brandName: "YOUR COMPANY",
  // Replace with your logo path, e.g. "assets/company-logo.png"
  logo: "assets/logo.svg",
  pages: {
    "001": {
      eyebrow: "A little surprise",
      title: "Oops! You went to the wrong QR!",
      message: "But since you're here, take a look around. Have a great day!",
      image: "assets/sample-image.svg",
      imageAlt: "Sample illustration",
      caption: "Replace this sample image and text with your own content."
    },
    "002": {
      eyebrow: "Special announcement",
      title: "Your message goes here",
      message: "Add a different message for QR code 002. You can also add an image below.",
      image: "",
      caption: ""
    },
    "003": {
      eyebrow: "A visual message",
      title: "Your image can go here",
      message: "Add a short description or leave this blank.",
      image: "assets/sample-image.svg",
      imageAlt: "Sample image",
      caption: "Your image caption"
    }
  }
};
