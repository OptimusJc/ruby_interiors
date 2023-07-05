/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["res.cloudinary.com"],
  },
  async rewrites() {
    return [
      {
        source: "/window-blinds-in-kenya",
        destination: "/window-blinds",
      },
      {
        source: "/frosted-window-films",
        destination: "/window-films",
      },
      {
        source: "/blogs/8",
        destination:
          "/blogs/8?title=Dressing+a+Slanted+Window+-+window+Blinds&description=If+you+have+moved+to+a+house+whose+windows+shape+are+not+the+convectional+rectangular+or+square%2C+you+might+be+in+a+fix+wondering+how+to+dress+the+window+without+killing+the+beauty+that+comes+with+the+shape.%0A%0AYou+can+consider+installing+vertical+window+blinds.+%0A%0AVertical+blinds+are+a+very+good+option+because+the+slats+can+be+cut+to+adopt+the+shape.+%0AThey+are+easy+to+open+again+as+compared+for+curtains.+There+are+control+chains+on+the+sides+which+you+pull+to+open+of+close.+%0A&url=https%3A%2F%2Fres.cloudinary.com%2Fdyqu11scu%2Fimage%2Fupload%2Fv1683717779%2FBlinds_on_a_slanted_Window_d268c402b7.jpg",
      },
      {
        source: "/frosted-window-films",
        destination: "/window-films",
      },
      {
        source: "/frosted-window-films",
        destination: "/window-films",
      },
      {
        source: "/frosted-window-films",
        destination: "/window-films",
      },
      {
        source: "/frosted-window-films",
        destination: "/window-films",
      },
    ];
  },
};

module.exports = nextConfig;
