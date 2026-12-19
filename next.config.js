/** @type {import('next').NextConfig} */

// Allow next/image to load uploads served by the Strapi backend (any host/port).
const strapiImagePatterns = (() => {
  try {
    const { protocol, hostname, port } = new URL(
      process.env.NEXT_PUBLIC_API_URL || "",
    );
    return [{ protocol: protocol.replace(":", ""), hostname, port }];
  } catch {
    return [];
  }
})();

const nextConfig = {
  // Lets a second dev server run beside yours without sharing (and fighting
  // over) .next, e.g. NEXT_DIST_DIR=.next-preview next dev -p 3123.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  async headers() {
    // No rule for /_next/static: Next already serves those as immutable in
    // production, where file names are content-hashed. In development the names
    // are NOT hashed (e.g. webpack.js), so forcing "immutable" there made the
    // browser keep stale chunks and Fast Refresh reload forever.
    return [
      {
        // Optimised images from next/image are already fingerprinted.
        source: "/_next/image",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=60",
          },
        ],
      },
    ];
  },
  images: {
    remotePatterns: [
      ...strapiImagePatterns,
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "placehold.co",
      },
      {
        protocol: "https",
        hostname: "rubyinteriors-test-lzyol.ondigitalocean.app",
      },
      {
        protocol: "https",
        hostname: "firebasestorage.googleapis.com",
      },
    ],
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
        source: "/blogs/9",
        destination:
          "/blogs/9?title=Choosing+the+Right+Roller+Blinds&description=If+you+are+looking+for+window+blind+for+your+office+or+home%2C+there+a+re+a+few+things+you+will+have+to+consider.%0A%0A%23%23%23%23+Function%0AWhat+do+you+want+to+achieve%3F%0A%0A-+Block-out+%0AFor+a+video+conferencing+room+where+you+want+to+block+out+light+completely%2C+you+might+consider+block+out+roller+blinds.+These+are+the+ones+which+will+block+out+the+light+and+visibility+completely.%C2%A0+The+white+roller+blinds+can+also+be+used+to+project+while+making+presentation.%0A%0A-+Blocking+the+sun.+%0AWe+have+sunscreen+roller+blinds+whose+window+blinds+sole+purpose+is+to+block+sun+rays+and+minimize+the+heat.%C2%A0+You+get+to+see+outside+clearly+and+also+get+enough+natural+light.%0A%0A-+Easy+to+maintain+blinds.%0A%0ACompare+to+vertical+blind+and+venetian+blinds%2C+roller+blinds+are+easy+to+operate.+They+have+a+control+chain+on+the+sides+which+you+pull+to+roller+down+or+up.+The+roller+blinds+available+from+our+store+are+manually+operated.+You+pull+a+control+chain+to+roll+up+or+down.+%0A%0A-+Easy+to+clean.%0A%0AMost+of+the+fabrics+we+have+are+synthetic.+To+clean+you+just+wipe+with+a+clean%2C+dump+soapy+cloth.%0A%0A-+Location%0AAn+office+located+in+a+very+windy+area%2C+like+an+office+in+top+floors+in+an+open+area%2C+roller+blinds+are+most+preferred+compared+to+vertical+or+venetian+blinds.+They+can+be+fastened+in+a+way+that+they+won%27t+be+blown+once+you+open+the+window.+The+strong+wind+is+notorious+for+causing+the+blinds+to+get+damaged+or+even+fall.%C2%A0+You+also+avoid+that+noise+caused+by+the+vertical+blinds+when+blown+by+the+wind.&url=https%3A%2F%2Fres.cloudinary.com%2Fdyqu11scu%2Fimage%2Fupload%2Fv1683222114%2FL59_503_Grey_Block_Out_Blinds_82d200cead.jpg",
      },
      {
        source: "/blogs/13",
        destination:
          "/blogs/13?title=The+Best+Wallpaper&description=%23+The+Best+Wallpapers+in+Kenya%0A%0AChoosing+a+wallpaper+highly+depends+on+your+preference.+Do+you+prefer+bold+colours+and+patterns+or+do+you+prefer+polite+and+subtle+ones.+%0A%0A%0AWe+have+some+with+bold+patterns+like+the+bricks+wallpapers.+These+wallpapers+do+mimic+natural+stones.+They+are+awesome+on+TV+wall.+They+are+also+great+for+highlighting+the+focal+wall.%0A%0AWe+have+plain+colour+wallpapers.+These+wallpapers+have+a+texture%2C+both+tangible+and+visible.+You+choose+a+plain+colour+over+wallpaper+when+you+are+specific+about+shade+and+texture.+Also+when+you+have+limted+time+to+do+walls+preparations.%0A%0AWe+have+modern+wallpapers.+Each+year+wallpaper+desighns+change+and+we+are+keen+to+move+with+trends.+We+also+have+the+old+school+ones+for+people+who+love+a+comtemporary+look.%0A%0AWe+have+wallpapers+with+cartoon+characters+for+kids+room.&url=https%3A%2F%2Fres.cloudinary.com%2Fdyqu11scu%2Fimage%2Fupload%2Fv1683717813%2FBricks_wallapers_32b38fc095.jpg",
      },
      {
        source: "/blogs/15",
        destination:
          "/blogs/15?title=Installation+of+Window+Films&description=We+offer+installation+services+for+all+our+products.+%0A%0AFor+a+good+quality+finish%2C+we+do+always+recommend+sending+one+of+our+team+members+to+do+site+visit.+This+helps+us+achieve+the+following%3B%0A%0A1.+We+take+measurements+to+make+sure+that+you+buy+the+right+quantity.+For+window+films%2C+a+roll+has+1.22*50+meters.+Once+we+cut+from+the+roll+we+count+as+sold.+We+also+don%27t+accept+the+excess+back%2C+and+we+don%27t+exchange.+With+the+right+measurements+we+will+ensure+that+there+are+no+excess+or+shortage.+%0A%0A2.+During+the+site+visit%2C+we+present+samples.+This+helps+to+avoid+disputes+after+installation+is+done.++We+also+give+options+for+you+to+choose+from.+%0A%0A3.+We+assess+the+surface.+Best+results+are+achieved+if+Installation+of+%5Bwindow+films%5D%28https%3A%2F%2Fwww.rubyinteriors.co.ke%2Fwindow-films%29%2C+%5Bwallpapers%5D%28https%3A%2F%2Fwww.rubyinteriors.co.ke%2Fwallpapers%29+and+%5Bcontact+papers%5D%28https%3A%2F%2Fwww.rubyinteriors.co.ke%2Fcontact-paper%29+is+done+of+smooth+surfaces.+If+the+surface+is+not+smooth%2C+for+example+if+there+is+an+existing+window+film+or+tint%2C+we+arrange+to+remove+before+installing+a+new+one.+&url=https%3A%2F%2Fres.cloudinary.com%2Fdyqu11scu%2Fimage%2Fupload%2Fv1683732832%2FRIL_17_X_Maroon_zebra_blinds_1_733118b494.jpg",
      },
      {
        source: "/blogs/17",
        destination:
          "/blogs/17?title=Contact-Papers&description=%5BWood+Effect+Contact+Papers%5D%28https%3A%2F%2Fwww.rubyinteriors.co.ke%2Fcontact-paper%29%0A%0AOur+client+was+remodeling+her+office.+She+didn%27t+want+to+change+her+doors+even+though+she+wanted+to+change+the+way+they+looked.+%0A%0AHer+office+theme+was+a+modern+look+that+incorporates+earth+colours.+%0A%0AThese+self-adhesive+contact+papers+allowed+to+achieve+a+wooden+finish+with+unique+grains.+The+grains+went+so+well+with+a+brown+marble+stone+which+she+choose+for+the+feature+wall.+%0A%0AContact+papers+gives+you+a+quick+fix.+For+example+when+the+space+is+rented+and+you+can%27t+do+an+expensive+upgrade+like+having+a+solid+wooden+door.+%0A%0AThey+are+also+available+in+so+many+patterns%2C+you+can+use+them+to+personalize+your+space.+&url=https%3A%2F%2Fres.cloudinary.com%2Fdyqu11scu%2Fimage%2Fupload%2Fv1686722780%2FWood_Effect_Contact_Papers_46f7ba816a.jpg",
      },
      {
        source: "/blogs/16",
        destination:
          "/blogs/16?title=Controlling+Excess+Sun+Heat&description=%5BBlock-out+roller+Blinds%5D%28https%3A%2F%2Fwww.rubyinteriors.co.ke%2Fwindow-blinds%29+%0A%0AThese+are+roller+blinds+that+are+made+of++PVC+material.+They+are+designed+to+block+light+and+heat+completely.+%0A%0AThey+are+ideal+for+office+spaces+which+normally+get+direct+sun+especially+on+the+afternoon+when+its+accompanied+by+excess+heat.+Your+roll+them+down+completely+to+control+heat+and+probably+use+Ac+for+cooling+your+space.+%0A%0AWe+have+installed+them+in++bedrooms+which+get+direct+sunlight+in+the+morning.+You+can+block-out+the+sun+up+to+the+time+you+want+to+wake-up.+%0A%0AIn+a+room+where+you+wish+to+do+away+with+curtains+and+do+sheers+only%2C+you+can+use+white+block-out+blinds+to+provide+you+with+privacy+at+night.+The+plainness+of+white+will+not+interfere+with+your+home+decor.+%0A%0AIn+offices+you+can+use+them+to+control+light+when+doing+video+conferencing.+They+also+help+to+reduce+glare+when+working+behind+screens.%0A%0AThe+synthetic+material+of+the+roller+blinds+is+easy+to+clean+and+maintain.+%0A%0A&url=https%3A%2F%2Fres.cloudinary.com%2Fdyqu11scu%2Fimage%2Fupload%2Fv1686722991%2FBlock_Out_Roller_Blinds_a44672adf2.jpg",
      },
    ];
  },
};

module.exports = nextConfig;

// Injected content via Sentry wizard below

const { withSentryConfig } = require("@sentry/nextjs");

module.exports = withSentryConfig(module.exports, {
  // For all available options, see:
  // https://www.npmjs.com/package/@sentry/webpack-plugin#options

  org: "browsi-q7",
  project: "ruby_interiors",

  // Only print logs for uploading source maps in CI
  silent: !process.env.CI,

  // For all available options, see:
  // https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/

  // Upload a larger set of source maps for prettier stack traces (increases build time)
  widenClientFileUpload: true,

  // Route browser requests to Sentry through a Next.js rewrite to circumvent ad-blockers.
  // This can increase your server load as well as your hosting bill.
  // Note: Check that the configured route will not match with your Next.js middleware, otherwise reporting of client-
  // side errors will fail.
  tunnelRoute: "/monitoring",

  webpack: {
    // Enables automatic instrumentation of Vercel Cron Monitors. (Does not yet work with App Router route handlers.)
    // See the following for more information:
    // https://docs.sentry.io/product/crons/
    // https://vercel.com/docs/cron-jobs
    automaticVercelMonitors: true,

    // Tree-shaking options for reducing bundle size
    treeshake: {
      // Automatically tree-shake Sentry logger statements to reduce bundle size
      removeDebugLogging: true,
    },
  },
});
