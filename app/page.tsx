import { Nav } from "@/components/Nav";
import { Countdown } from "@/components/Countdown";
import { Cta } from "@/components/Cta";
import { LodgeTabs } from "@/components/LodgeTabs";
import { Faq } from "@/components/Faq";
import { Wistia } from "@/components/Wistia";
import { Marquee } from "@/components/Marquee";
import { Reveal, Rise } from "@/components/motion";

// Markup and class names are a 1:1 port of the Webflow page; styling lives in app/webflow.css.
const DEADLINE = "2027-02-28T23:59:59";

const lodgeTabs = [
  { label: "Bird Eye View", photos: [["", "Guests Bungalows"], ["kedua", "Restaurant and Staff Area"], ["ketiga", "Restaurant/Dive Center"], ["keempat", "Staff Area"], ["kelima", "Restaurant and The Main Jetty"], ["keenam", "Arrival Platform"]] },
  { label: "Guests Bungalows", photos: [["bungalows", "Overwater Bungalows at Sunrise"], ["kedua bungalows2", "Solo Traveler in front of Bungalow"], ["ketiga bungalows3", "Sunset View Over Bungalows"], ["keempat bungalows4", "Bedroom Interior"], ["kelima bungalows5", "Deck Facing Turquoise Waters"], ["keenam bungalows6", "Sunset Dining on Private Deck"]] },
  { label: "Activities", photos: [["act", "Scuba Diving"], ["kedua act2", "Yoga at Sunset"], ["ketiga act3", "Boat Excursions"], ["keempat act4", "Waterfall Trips"], ["kelima act5", "Snorkeling"], ["keenam act6", "Sunset Relaxation"]] },
  { label: "The Papuan Comunity", photos: [["pap", "Local Villagers Welcoming Guests"], ["kedua pap2", "Traditional Dances"], ["ketiga pap3", "Canoe Activities"], ["keempat pap4", "Children Learning with Guests"], ["kelima pap5", "Community Celebration"], ["keenam pap6", "Cooking Activity with Locals"]] },
] satisfies { label: string; photos: [string, string][] }[];

const faqs = [
  [
    { q: "What exactly am I investing in?", a: "You are investing via a SAFE into the holding company that owns and operates the Maharaja Raja Ampat eco‑resort platform. Your SAFE converts into equity at a future priced funding round." },
    { q: "Why use a SAFE instead of issuing equity now?", a: "A SAFE allows early investors to enter at clearly defined valuation caps before relaunch and stabilization. It reduces early legal complexity, aligns incentives, and rewards early conviction with higher effective ownership." },
    { q: "What entity am I investing into?", a: "The SAFE is issued through a U.S.‑based entity using market‑standard, SEC‑compliant documentation." },
    { q: "How is the valuation determined?", a: "Valuations are based on conservative hospitality benchmarks applied to stabilized operating performance, comparable eco‑resort multiples, and scarcity‑driven asset value. The $1.6M valuation reflects the first full operating year post‑relaunch." },
    { q: "What gives you confidence in demand?", a: "Demand is validated by Raja Ampat’s visitor volumes, long booking lead times at nearby private‑island resorts, established $450–$650 nightly pricing, and global demand for experience‑led travel." },
    { q: "What are the key risks?", a: "Key risks include relaunch execution, seasonality, and regulatory delays. These are mitigated by an existing resort footprint, phased expansion, and conservative pricing and occupancy assumptions." },
  ],
  [
    { q: "How is environmental and community impact managed?", a: "Maharaja operates on a low‑impact, low‑density model with an existing footprint and strong local community relationships. UNESCO designation reinforces long‑term stewardship expectations." },
    { q: "What is the expected exit strategy?", a: "Exit pathways include minority investment from eco‑conscious hospitality groups, portfolio‑level expansion, and secondary liquidity during later funding rounds." },
    { q: "When does my SAFE convert into equity?", a: "At the next priced equity round. Early valuation caps result in higher effective ownership." },
    { q: "What is the minimum investment?", a: "Expected $10k–$25k, finalized prior to tranche close." },
    { q: "Why invest now instead of after relaunch?", a: "Investing now provides entry below operational value, maximum exposure to relaunch and expansion upside, and priority allocation before later‑stage capital enters at higher valuations." },
  ],
];

export default function Home() {
  return (
    <>

    <div className="sticky-header">
      <Nav />
      <Countdown deadline={DEADLINE} />
    </div>
    <section className="section-37">
      <div className="w-layout-blockcontainer container-47 w-container">
        <div className="div-block-281">
          <Rise className="div-block-301">
            <div>
              <div className="div-block-584">
                <div className="div-block-280">
                  <img
                    src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/69482252efe4a10015e84af8_account-circle-fill.svg"
                    loading="lazy"
                    alt=""
                    className="image-90"
                  />
                  <div className="text-block-107">Current Investors Only</div>
                </div>
                <div className="div-block-280 invited">
                  <img
                    src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6948224cff7e0a396eb9f518_checkbox-circle-fill.svg"
                    loading="lazy"
                    alt=""
                    className="image-91"
                  />
                  <div className="text-block-107 invited">Invited</div>
                </div>
              </div>
              <h2 className="heading-61">
                Own a piece of the Last Paradise: Raja Ampat
              </h2>
              <div className="text-block-226">
                75% of the planet&#x27;s coral species used to replenish global
                reefs. The highest concentration of life on Earth.
              </div>
              <div className="div-block-637">
                <div className="text-block-313">
                  &quot;The only genuinely eco-friendly divers resort in the
                  world.&quot;
                </div>
                <div className="text-block-314">— Lonely Planet</div>
              </div>
              <div className="div-block-283 mobil">
                <Wistia className="w-embed w-script" id="hwqx2600zx" aspect="1.7647058823529411" />
              </div>
              <div className="div-block-583">
                <h3 className="heading-81">TOP REASONS TO INVEST:</h3>
              </div>
              <div className="div-block-368">
                <div className="div-block-369">
                  <img
                    src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6971fba3372225719e392a32_checkbox-circle-fill.svg"
                    loading="lazy"
                    alt=""
                    className="image-114"
                  />
                </div>
                <div className="div-block-370">
                  <div className="text-block-151">
                    <span className="text-span-161">Incomparable destination</span>
                    - High demand for luxury
                  </div>
                </div>
              </div>
              <div className="div-block-368">
                <div className="div-block-369">
                  <img
                    src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6971fba3372225719e392a32_checkbox-circle-fill.svg"
                    loading="lazy"
                    width="24"
                    alt=""
                    className="image-115"
                  />
                </div>
                <div className="div-block-370">
                  <div className="text-block-151">
                    <span className="text-span-162">All permits in place</span> -
                    Existing operational track record
                  </div>
                </div>
              </div>
              <div className="div-block-368">
                <div className="div-block-369">
                  <img
                    src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6971fba3372225719e392a32_checkbox-circle-fill.svg"
                    loading="lazy"
                    alt=""
                    className="image-116"
                  />
                </div>
                <div className="div-block-370">
                  <div className="text-block-151">
                    <span className="text-span-163">Revenue Activation</span> - A
                    short renovation to re-open
                  </div>
                </div>
              </div>
              <div className="div-block-368">
                <div className="div-block-369">
                  <img
                    src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6971fba3372225719e392a32_checkbox-circle-fill.svg"
                    loading="lazy"
                    alt=""
                    className="image-117"
                  />
                </div>
                <div className="div-block-370">
                  <div className="text-block-151">
                    <span className="text-span-164">Active conservation</span> -
                    Ecosystems and local communities
                  </div>
                </div>
              </div>
              <div className="div-block-368">
                <div className="div-block-369">
                  <img
                    src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6971fba3372225719e392a32_checkbox-circle-fill.svg"
                    loading="lazy"
                    alt=""
                    className="image-118"
                  />
                </div>
                <div className="div-block-370">
                  <div className="text-block-151">
                    <span className="text-span-165">Growing Demand</span> - The
                    &quot;Eco Lifestyle&quot; trend
                  </div>
                </div>
              </div>
              <div className="div-block-427">
                <Cta className="cta-section">Secure Your Share</Cta>
              </div>
            </div>
          </Rise>
          <Rise className="div-block-599" delay={0.15}>
            <div className="div-block-283">
              <Wistia className="w-embed w-script" id="hwqx2600zx" aspect="1.7647058823529411" />
            </div>
            <div className="div-block-419">
              <div className="div-block-582">
                <div className="text-block-300">$60,000 Special terms Left!</div>
              </div>
              <div className="div-block-581">
                <div className="div-block-420">
                  <div className="text-block-204">
                    <span className="text-span-64">$40,000</span> Committed
                  </div>
                  <div className="text-block-258">$60,000 Special terms Left!</div>
                </div>
                <div className="div-block-421">
                  <div className="div-block-422"></div>
                </div>
                <div className="div-block-522">
                  <div className="text-block-206">
                    Goal: <span className="text-span-64">$700,000</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="div-block-288">
              <div className="div-block-289">
                <div className="div-block-291">
                  <div className="text-block-148">Current Offer</div>
                  <div className="text-block-108">$1.0M</div>
                  <div className="text-block-190">Valuation Cap</div>
                </div>
                <div className="div-block-308">
                  <img
                    loading="lazy"
                    src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6948b0c55876160de56542f2_Frame.png"
                    alt=""
                    className="image-92"
                  />
                </div>
              </div>
              <div className="div-block-289">
                <div className="div-block-291">
                  <div className="text-block-148">Minimum Investment</div>
                  <div className="text-block-108">$10,000</div>
                </div>
                <div className="div-block-308">
                  <img
                    src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6948b0c58fc622a99d308377_OBJECTS.png"
                    loading="lazy"
                    alt=""
                    className="image-76"
                  />
                </div>
              </div>
            </div>
          </Rise>
        </div>
      </div>
    </section>
    <section className="section-80">
      <Reveal className="w-layout-blockcontainer container-96 w-container">
        <div className="div-block-587">
          <div className="div-block-588">
            <Wistia className="code-embed-2 w-embed w-script" id="wc42bbklwe" aspect="1.348314606741573" />
          </div>
          <div className="div-block-589">
            <div>
              <div className="text-block-307">
                Bleaching, over-tourism, and pollution are collapsing marine
                ecosystems globally.
              </div>
              <div className="text-block-319">
                Once destroyed, reef systems do not recover within a human
                lifetime.
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
    <section className="section-81">
      <Reveal className="w-layout-blockcontainer container-97 w-container">
        <div className="div-block-590">
          <h2 className="heading-124">
            Raja Ampat is still alive and it&#x27;s an outlier
          </h2>
          <div className="text-block-302">
            Raja Ampat sits in the Coral Triangle and remains one of the most
            biodiverse reef systems on Earth
          </div>
        </div>
        <div className="div-block-591">
          <div className="div-block-592">
            <div>
              <img
                src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6968e8b29bdc1b1749075849_coral%201.svg"
                loading="lazy"
                alt=""
              />
            </div>
            <div className="text-block-303">75%</div>
            <div className="text-block-304">of the world’s coral species</div>
          </div>
          <div className="div-block-592 kedua">
            <div>
              <img
                src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6968e8f0600cc6de0c48dcfd_fish%201.svg"
                loading="lazy"
                alt=""
              />
            </div>
            <div className="text-block-303">1,500</div>
            <div className="text-block-304">species of fish<br />‍</div>
          </div>
        </div>
        <div className="div-block-593">
          <div className="text-block-305">
            A rare natural refuge as reefs decline elsewhere
          </div>
          <div className="text-block-306">
            Reef replenishment activities here hold the key for worldwide
            restorative initiatives
          </div>
        </div>
      </Reveal>
    </section>
    <section className="section-82">
      <Reveal className="w-layout-blockcontainer container-98 w-container">
        <div className="div-block-587">
          <div className="div-block-589">
            <div>
              <h2 className="heading-123">
                A sanctuary with the hard parts already solved
              </h2>
              <div className="text-block-308">
                Permits, local stakeholder alignment, and logistics are the real
                bottlenecks in Raja Ampat.
              </div>
              <div className="text-block-308">
                Maharaja has them solved. The eco-luxury dive resort sits on its
                own 25-hectare private island, with control over the guest
                experience and protection of its environmental perimeter.
              </div>
              <div className="text-block-308">
                This investment funds the renovation to relaunch as a
                legacy-grade destination.
              </div>
              <div className="div-block-594">
                <div className="text-block-309">Already rated on</div>
                <img
                  src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6968eb2a34a707995f183899_image%2040.svg"
                  loading="lazy"
                  alt=""
                  className="image-121"
                />
              </div>
              <div className="text-block-311">
                Already exceptional — simply in need of renovation.
              </div>
            </div>
          </div>
          <div className="div-block-595"></div>
        </div>
      </Reveal>
    </section>
    <section className="section-83">
      <Reveal className="w-layout-blockcontainer container-99 w-container">
        <div className="div-block-596">
          <img
            loading="lazy"
            src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6968ee1c513401e274f90b34_Frame%2036525.svg"
            alt=""
            className="image-119"
          />
        </div>
        <div className="div-block-597">
          <h2 className="heading-125">
            “One of the only genuinely eco-friendly dive destinations in the
            world.&quot;
          </h2>
        </div>
        <div className="div-block-598">
          <img
            sizes="(max-width: 767px) 100vw, (max-width: 991px) 728px, 940px"
            srcSet="
              https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6964b962ddf2f3eebce9e44e_lonely%20planet-white-p-500.png  500w,
              https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6964b962ddf2f3eebce9e44e_lonely%20planet-white.png       1000w
            "
            alt=""
            src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6964b962ddf2f3eebce9e44e_lonely%20planet-white.png"
            loading="lazy"
            className="image-120"
          />
        </div>
      </Reveal>
    </section>
    <section id="the-island" className="section-41">
      <Reveal className="w-layout-blockcontainer container-52 w-container">
        <div className="div-block-316">
          <h2 className="heading-66">Dokri Island: A Private Tropical Sanctuary</h2>
          <div className="text-block-119">
            A Private Island Surrounded by 25 Hectares of Protected Coral Reef
          </div>
          <div className="text-block-118">
            Dokri Island lies at the heart of Raja Ampat, widely known as
            <span className="text-span-151">“The Last Paradise on Earth.”</span> It
            offers unmatched natural beauty
          </div>
        </div>
      </Reveal>
      <Marquee />
    </section>
    <section className="section-42">
      <Reveal className="w-layout-blockcontainer container-53 w-container">
        <div className="div-block-317">
          <h2 className="heading-68">MahaRaja Eco Dive Lodge</h2>
          <div className="text-block-122">
            MahaRaja Eco Dive Lodge a Closer Look
          </div>
          <div className="text-block-120">
            Experience MahaRaja through the lens of its guests peaceful
            sunrises, crystal-clear waters, warm Papuan hospitality, and the
            untouched natural beauty that defined every stay.
          </div>
        </div>
        <LodgeTabs tabs={lodgeTabs} />
      </Reveal>
    </section>
    <section className="section-84">
      <Reveal className="w-layout-blockcontainer container-100 w-container">
        <div className="div-block-604">
          <h2 className="heading-126">Comparable Excellence</h2>
          <div className="text-block-315">
            Maharaja sits among Raja Ampat’s most successful private-island
            resorts, within the same protected archipelago. We aren&#x27;t
            guessing at the math; we are re-entering a proven, high-performance
            market.
          </div>
        </div>
        <div className="div-block-600">
          <div className="div-block-602">
            <img
              loading="lazy"
              src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/695df6a3366fdeaf9ed23a34_papua.png"
              alt=""
              className="image-122"
            /><img
              sizes="100vw"
              srcSet="
                https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/694ef54de0b92e2093960300_ff09deba7184a7ebc25eda017faced9e1c4b093f-p-500.png 500w,
                https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/694ef54de0b92e2093960300_ff09deba7184a7ebc25eda017faced9e1c4b093f.png       575w
              "
              alt=""
              src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/694ef54de0b92e2093960300_ff09deba7184a7ebc25eda017faced9e1c4b093f.png"
              loading="lazy"
              className="image-123"
            />
          </div>
        </div>
        <div className="div-block-601">
          <div>
            <div className="text-block-317">
              Papua Paradise &amp; Wai Resort: Established peers achieving
              <span className="text-span-113">$450–$650/night</span> rates (full
              board)
            </div>
          </div>
          <div className="div-block-603">
            <div className="text-block-316">The Benchmark</div>
          </div>
        </div>
      </Reveal>
    </section>
    <section className="section-85">
      <Reveal className="w-layout-blockcontainer container-101 w-container">
        <div className="div-block-605">
          <div className="div-block-607"></div>
          <div>
            <div><h2 className="heading-127">Why this asset is defensible</h2></div>
            <div className="div-block-606">
              <img
                src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6969098eb0366e903409e770_Frame%2057%20(1).svg"
                loading="lazy"
                alt=""
              />
              <div>High-margin, low-density luxury model</div>
            </div>
            <div className="div-block-606">
              <img
                src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6969098e674438df1888374f_Frame%2057%20(2).svg"
                loading="lazy"
                alt=""
              />
              <div>Private island control</div>
            </div>
            <div className="div-block-606">
              <img
                src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6969098e9ee61c240b61a9e9_Frame%2057%20(3).svg"
                loading="lazy"
                alt=""
              />
              <div>World renowned reef ecosystem in high demand</div>
            </div>
            <div className="div-block-606">
              <img
                src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6969098ea4982b1489951370_Frame%2057%20(4).svg"
                loading="lazy"
                alt=""
              />
              <div>Early entry window before relaunch reprices the asset</div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
    <section className="section-86">
      <Reveal className="w-layout-blockcontainer container-102 w-container">
        <div>
          <h2 className="heading-128">
            Purpose, capital discipline, operational excellence
          </h2>
          <div className="text-block-320">
            “Luxury and absolute conservation are not opposites. They are the
            future.”
          </div>
        </div>
        <div className="div-block-608">
          <div className="div-block-609">
            <div className="div-block-610">
              <div className="div-block-734">
                <div className="text-block-321">Graeme Ogilvie</div>
                <div className="text-block-322">Co-Founder</div>
                <div className="text-block-323">
                  25+ years in investment banking, consulting, and startups.
                  Conservation-aligned investor.
                </div>
              </div>
            </div>
            <div className="div-block-610 kedua">
              <div className="div-block-735">
                <div className="text-block-321">Koen Rotty</div>
                <div className="text-block-322">Co-Founder</div>
                <div className="text-block-323">
                  Experienced operator with deep execution and sustainability
                  leadership.
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
    <section className="section-107">
      <Reveal className="w-layout-blockcontainer container-123 w-container">
        <div className="div-block-713">
          <div className="div-block-717">
            <div className="gambar">
              <div className="text-block-385">Phase 1 - Relaunch</div>
            </div>
            <div className="div-block-716">
              <div className="text-block-386">Renovation &amp; Relaunch 2026</div>
              <div className="text-block-387">
                Focused on Renovating and Reactiving Resort Operations
              </div>
              <div className="text-block-388">Planned improvements include:</div>
              <div className="div-block-715">
                <div className="div-block-714">
                  <img
                    src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6971fe900f432cef0af2918c_Frame%2036396.svg"
                    loading="lazy"
                    alt=""
                    className="image-143"
                  />
                  <div className="text-block-389">
                    Upgrading existing guest bungalows
                  </div>
                </div>
                <div className="div-block-714">
                  <img
                    src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6971fe90b5c90e7ff3ec2865_Frame%2036396%20(1).svg"
                    loading="lazy"
                    alt=""
                    className="image-143"
                  />
                  <div className="text-block-390">
                    Renovating the dive center and jetty
                  </div>
                </div>
                <div className="div-block-714">
                  <img
                    src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6971fe907b60eebed6e90307_Frame%2036396%20(2).svg"
                    loading="lazy"
                    alt=""
                    className="image-143"
                  />
                  <div className="text-block-391">
                    Improving utilities, water systems, and operational
                    infrastructure
                  </div>
                </div>
                <div className="div-block-714">
                  <img
                    src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6971fe907114cd24d0b5b131_Frame%2036396%20(3).svg"
                    loading="lazy"
                    alt=""
                    className="image-143"
                  />
                  <div className="text-block-392">
                    Enhancing restaurant and common-area
                  </div>
                </div>
              </div>
              <div className="text-block-393">
                Indicative post-money valuation: ~$1.6M
              </div>
            </div>
          </div>
          <div className="div-block-717 kedua-phase">
            <div className="gambar kedua-gambar">
              <div className="text-block-385">Phase 2 - Expansion</div>
            </div>
            <div className="div-block-716">
              <div className="text-block-386">10 Active Bungalows</div>
              <div className="text-block-387">
                Focused on Renovating and Reactiving Resort Operations
              </div>
              <div className="text-block-388">Planned improvements include:</div>
              <div className="div-block-715">
                <div className="div-block-714">
                  <img
                    src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6971fe900f432cef0af2918c_Frame%2036396.svg"
                    loading="lazy"
                    alt=""
                    className="image-143"
                  />
                  <div className="text-block-389">
                    Upgrading existing guest bungalows
                  </div>
                </div>
                <div className="div-block-714">
                  <img
                    src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6971fe90b5c90e7ff3ec2865_Frame%2036396%20(1).svg"
                    loading="lazy"
                    alt=""
                    className="image-143"
                  />
                  <div className="text-block-390">
                    Renovating the dive center and jetty
                  </div>
                </div>
                <div className="div-block-714">
                  <img
                    src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6971fe907b60eebed6e90307_Frame%2036396%20(2).svg"
                    loading="lazy"
                    alt=""
                    className="image-143"
                  />
                  <div className="text-block-391">
                    Improving utilities, water systems, and operational
                    infrastructure
                  </div>
                </div>
                <div className="div-block-714">
                  <img
                    src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6971fe907114cd24d0b5b131_Frame%2036396%20(3).svg"
                    loading="lazy"
                    alt=""
                    className="image-143"
                  />
                  <div className="text-block-392">
                    Enhancing restaurant and common-area
                  </div>
                </div>
              </div>
              <div className="text-block-393">
                Indicative post-money valuation: ~$1.6M
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
    <section id="investment" className="section-87">
      <Reveal className="w-layout-blockcontainer container-103 w-container">
        <div className="div-block-611">
          <h2 className="heading-129">Predictable upside through milestones</h2>
          <div className="text-block-324">
            Maharaja&#x27;s upside comes from a predictable sequence well
            studied among peers in the region:
          </div>
          <div className="div-block-612">
            <div className="text-block-326">Renovate</div>
            <img
              src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/69691292c6697a9a1659bc33_arrow-right-circle-line.svg"
              loading="lazy"
              alt=""
              className="image-125"
            />
            <div className="text-block-326">Reopen</div>
            <img
              src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/69691292c6697a9a1659bc33_arrow-right-circle-line.svg"
              loading="lazy"
              alt=""
              className="image-126"
            />
            <div className="text-block-326">Stabilize</div>
            <img
              src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/69691292c6697a9a1659bc33_arrow-right-circle-line.svg"
              loading="lazy"
              alt=""
              className="image-127"
            />
            <div className="text-block-326">Expand</div>
          </div>
        </div>
        <div className="div-block-616">
          <div className="div-block-613">
            <img
              src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/69722e25bd8e19090593b598_Group%20691314666.svg"
              loading="lazy"
              alt=""
              className="image-124"
            />
          </div>
        </div>
        <div className="div-block-622">
          <div className="text-block-331">Early investors benefit from :</div>
          <div className="div-block-623">
            <div className="div-block-624">
              <img
                src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6969158d46a0befd4bfcef49_Frame%2057%20(5).svg"
                loading="lazy"
                alt=""
              />
              <div className="text-block-381">Lower entry caps before relaunch</div>
            </div>
            <div className="div-block-624">
              <img
                src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6969158d936ea06a08d7f8b8_Frame%2057%20(6).svg"
                loading="lazy"
                alt=""
              />
              <div className="text-block-382">
                Value creation through clear milestones
              </div>
            </div>
            <div className="div-block-624">
              <img
                src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6969158d6f02f6421628d41a_Frame%2057%20(7).svg"
                loading="lazy"
                alt=""
              />
              <div className="text-block-383">Scarcity-backed demand</div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
    <section className="section-108">
      <Reveal className="w-layout-blockcontainer container-124 w-container">
        <div>
          <h1 className="heading-152">Investor Perks</h1>
          <div className="text-block-394">Believe in Us, Enjoy with Us!</div>
        </div>
        <div className="div-block-726">
          <div>
            <div className="div-block-727"></div>
            <div className="div-block-729">
              <div className="div-block-728">
                <h1 className="heading-153">$25k</h1>
                <ul role="list" className="list-13">
                  <li className="list-item-15">5 Nights Complimentary Stay</li>
                </ul>
              </div>
            </div>
          </div>
          <div>
            <div className="div-block-727 gambar2"></div>
            <div className="div-block-729">
              <div className="div-block-728">
                <h1 className="heading-153">$50k</h1>
                <ul role="list" className="list-13">
                  <li className="list-item-15">2-Week Complimentary Stay</li>
                  <li className="list-item-15">Scuba Diving Trip For 1</li>
                </ul>
              </div>
            </div>
          </div>
          <div>
            <div className="div-block-727 gambar3"></div>
            <div className="div-block-729">
              <div className="div-block-728">
                <h1 className="heading-153">$100k</h1>
                <ul role="list" className="list-13">
                  <li className="list-item-15">1 Month Complimentary Stay</li>
                  <li className="list-item-15">
                    Private Cultural Experience Trip for 1
                  </li>
                  <li className="list-item-15">Scuba Diving Trip for 1</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="div-block-730">
          <ul role="list" className="list-14">
            <li className="list-item-16">
              Complimentary Stays are redeemable within 24 months of reopening
            </li>
            <li className="list-item-17">
              Scuba Diving and Cultural Experience itinerary is dependant on
              seasonal trend
            </li>
          </ul>
          <div className="text-block-396">Notice</div>
        </div>
      </Reveal>
    </section>
    <section className="section-47">
      <Reveal className="w-layout-blockcontainer container-58 w-container">
        <div><h2 className="heading-73">5 Exit Opportunities</h2></div>
        <div className="div-block-337">
          <div className="div-block-341"></div>
          <div className="div-block-340">
            <div className="div-block-338">
              <img
                src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6969a6bc2e26d6571ae88e0f_Frame%2057.svg"
                loading="lazy"
                alt=""
              />
              <div className="div-block-339">
                <div className="text-block-132">New investors buy your shares</div>
              </div>
            </div>
            <div className="div-block-338 kedua">
              <img
                src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6969a6bccda953ca71c2a08f_Frame%2057%20(1).svg"
                loading="lazy"
                alt=""
              />
              <div className="div-block-339">
                <div className="text-block-132">
                  Company is bought or IPO’s in any country
                </div>
              </div>
            </div>
            <div className="div-block-338 ketiga">
              <img
                src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6969a6bc69bbb4a37154f0e0_Frame%2057%20(2).svg"
                loading="lazy"
                alt=""
              />
              <div className="div-block-339">
                <div className="text-block-132">
                  Minority or strategic acquisition by eco-conscious hospitality
                  groups
                </div>
              </div>
            </div>
            <div className="div-block-338 keempat">
              <img
                src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6969a6bc89d521c7a3016b6f_Frame%2057%20(3).svg"
                loading="lazy"
                alt=""
              />
              <div className="div-block-339">
                <div className="text-block-132">
                  Portfolio expansion supported by growth capital
                </div>
              </div>
            </div>
            <div className="div-block-338 kelima">
              <img
                src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6969a6bcfbab25271c42f164_Frame%2057%20(4).svg"
                loading="lazy"
                alt=""
              />
              <div className="div-block-339">
                <div className="text-block-132">Bungalow revenue rights sales</div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
    <section className="section-52">
      <Reveal className="w-layout-blockcontainer container-104 w-container">
        <div className="div-block-625">
          <div className="pin-badge revisi">
            <img
              sizes="(max-width: 767px) 100vw, (max-width: 991px) 728px, 750px"
              srcSet="
                https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/69450ef0b411be1667e23f93_e37f652c415cc82f5ccbe8f809e3430c3b8a5801-p-500.png 500w,
                https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/69450ef0b411be1667e23f93_e37f652c415cc82f5ccbe8f809e3430c3b8a5801.png       750w
              "
              alt=""
              src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/69450ef0b411be1667e23f93_e37f652c415cc82f5ccbe8f809e3430c3b8a5801.png"
              loading="lazy"
              className="image-128"
            />
          </div>
        </div>
        <div className="div-block-626">
          <h2 className="heading-131">Invest in what can’t be rebuilt</h2>
          <div className="text-block-333">
            Raja Ampat is supply-capped by conservation laws.Intact reefs are
            getting rarer. Demand for low-impact luxury is rising.
          </div>
          <div className="text-block-333">
            This is a proven asset on of Earth&#x27;s rarest locations. Protect
            its unique reef systems by owning a piece of the Last Paradise.
          </div>
          <Cta className="cta-section">Invest Now</Cta>
        </div>
      </Reveal>
      <div className="div-block-738">
        <img
          src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6976c288a2f86f21e1c38c51_Vector%20(2).svg"
          loading="lazy"
          alt=""
          className="image-146"
        /><img
          src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6976c288112b4012458a57f8_Vector%20(3).svg"
          loading="lazy"
          alt=""
          className="image-147"
        />
      </div>
      <Reveal id="FAQ" className="w-layout-blockcontainer container-62 w-container">
        <div className="div-block-356">
          <h2 className="heading-80">Get the answers you need about MahaRaja</h2>
        </div>
        <Faq items={faqs.flat()} />
      </Reveal>
      <Reveal className="w-layout-blockcontainer container-63 w-container">
        <div className="div-block-357">
          <div className="div-block-358">
            <img
              src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/69450ef0b411be1667e23f93_e37f652c415cc82f5ccbe8f809e3430c3b8a5801.png"
              loading="lazy"
              sizes="(max-width: 767px) 100vw, (max-width: 991px) 728px, 750px"
              srcSet="
                https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/69450ef0b411be1667e23f93_e37f652c415cc82f5ccbe8f809e3430c3b8a5801-p-500.png 500w,
                https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/69450ef0b411be1667e23f93_e37f652c415cc82f5ccbe8f809e3430c3b8a5801.png       750w
              "
              alt=""
            />
          </div>
          <div className="div-block-359">
            <div className="text-block-140">© 2026 All Rights Reserved</div>
          </div>
          <div className="div-block-360">
            <a
              href="https://www.youtube.com/channel/UChvFUcwNjxrsohfsrU_rQlA"
              target="_blank"
              className="w-inline-block"
              ><img
                src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6969bd5f9ffa58b6e094e7fd_Frame%2085.svg"
                loading="lazy"
                alt="" /></a
            ><a
              href="https://www.instagram.com/maharaja_eco_dive_lodge"
              target="_blank"
              className="w-inline-block"
              ><img
                src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6969bd5f3491ef308027a541_Frame%2086.svg"
                loading="lazy"
                alt="" /></a
            ><a
              href="https://www.facebook.com/MahaRajaEcoDiveLodge#"
              target="_blank"
              className="w-inline-block"
              ><img
                src="https://cdn.prod.website-files.com/68906c2eb26f26166bc996df/6967b19c96bab39deba70c39_Frame%2087%20(1).svg"
                loading="lazy"
                alt=""
            /></a>
          </div>
        </div>
      </Reveal>
    </section>
    </>
  );
}
