import { notoSansJp } from '@/lib/fonts';
import PageEnd from '@/components/PageEnd';
import { ExploreGallery, ExploreHero, ExploreRows, ExploreWords } from '@/components/Explore';

const IMG = '/images/the-shelter';
const DESCRIPTION =
  'Lều cắm trại gồm những phần nào: lớp vỏ ngoài, tarp, phòng ngủ, ánh sáng và sưởi, cùng vài chữ Nhật nên biết.';

export const metadata = {
  title: 'Lều – The Shelter',
  description: DESCRIPTION,
  alternates: { canonical: '/the-shelter' },
  openGraph: {
    url: '/the-shelter',
    title: 'Lều – The Shelter | Camp Nhà Thỏ',
    description: DESCRIPTION,
    images: [
      {
        url: '/images/og-the-shelter.jpg',
        width: 1200,
        height: 630,
        alt: 'Cận cảnh mái lều vòm màu xám giữa rừng cây',
      },
    ],
  },
  twitter: {
    title: 'Lều – The Shelter | Camp Nhà Thỏ',
    description: DESCRIPTION,
    images: ['/images/og-the-shelter.jpg'],
  },
};

const ROWS = [
  {
    no: '01 · NGOẠI THẤT',
    title: 'Lều hai phòng',
    src: `${IMG}/leu-hai-phong.webp`,
    alt: 'Lều hai phòng màu be giữa rừng cây, cửa phòng khách cuộn lên, bên trong có võng và ghế, lửa trại cháy trước cửa',
    lead: 'Một mái vải chia làm hai khu: phòng ngủ phía trong, phòng khách có mái che phía trước.',
    note: 'Cửa phòng khách cuộn lên được khi trời đẹp, buông xuống khi gió lạnh hay mưa. Bàn ghế, giày dép để ở phòng khách, nên phòng ngủ luôn sạch và khô.',
  },
  {
    no: '02 · NGOẠI THẤT',
    title: 'Tarp',
    src: `${IMG}/tarp.webp`,
    width: '1620',
    height: '1080',
    alt: 'Tấm tarp căng trên cột giữa bãi cỏ lúc chập tối, bên dưới là bàn ghế, đèn và võng',
    lead: 'Tấm vải căng trên cột, làm mái che cho khu ngồi ngoài trời.',
    note: 'Tarp che nắng ban ngày, che sương và mưa nhỏ ban đêm. Dây căng và cọc giữ tarp đứng vững khi có gió, nên buổi tối đi lại cần để ý dây.',
  },
  {
    no: '03 · NỘI THẤT',
    title: 'Phòng ngủ',
    src: `${IMG}/phong-ngu.webp`,
    alt: 'Bên trong lều, sàn trải thảm hoa văn, túi ngủ cuộn gọn ở góc',
    lead: 'Sàn trải thảm, đệm và túi ngủ cho từng người.',
    note: 'Hơi lạnh từ mặt đất lên mạnh hơn ta nghĩ. Lớp đệm lót dưới lưng giữ ấm không kém gì túi ngủ, nhất là vào mùa lạnh.',
  },
  {
    no: '04 · NỘI THẤT',
    title: 'Ánh sáng và sưởi',
    src: `${IMG}/anh-sang.webp`,
    alt: 'Góc lều buổi tối với đèn ánh vàng, nến và bát trên bàn gỗ nhỏ, lò sưởi bên cạnh',
    lead: 'Đèn ánh vàng, bàn nhỏ, một góc ngồi ấm cho buổi tối.',
    note: 'Lò sưởi trong lều chỉ dùng khi có thông gió và máy báo khí CO, và tắt hẳn trước khi đi ngủ.',
  },
];

const WORDS = [
  {
    jp: 'フライシート',
    read: 'furai shīto',
    vi: 'Lớp vỏ ngoài',
    text: 'Lớp vải chống mưa phủ bên ngoài lều, chịu nắng, mưa và gió.',
  },
  {
    jp: 'インナーテント',
    read: 'innā tento',
    vi: 'Phòng ngủ bên trong',
    text: 'Lớp lều phía trong, thoáng khí, thường có lưới chống côn trùng.',
  },
  {
    jp: 'グランドシート',
    read: 'gurando shīto',
    vi: 'Tấm lót đáy',
    text: 'Trải dưới lều để chống ẩm và giữ đáy lều không bị cọ rách.',
  },
  {
    jp: 'ペグ',
    read: 'pegu',
    vi: 'Cọc',
    text: 'Đóng xuống đất để giữ lều và tarp. Đất cứng cần cọc thép, đất mềm cần cọc dài hơn.',
  },
  {
    jp: 'ガイロープ',
    read: 'gai rōpu',
    vi: 'Dây căng',
    text: 'Kéo từ lều hoặc tarp xuống cọc, giúp đứng vững khi có gió. Ban đêm dễ vấp nếu không để ý.',
  },
  {
    jp: '結露',
    read: 'ketsuro',
    vi: 'Đọng hơi nước',
    text: 'Hơi ấm trong lều gặp lớp vải lạnh sẽ đọng thành giọt. Mở lỗ thông gió giúp giảm bớt.',
  },
];

const GALLERY = [
  {
    file: 'm-leu-vom',
    size: 'square',
    w: 1500,
    h: 1000,
    alt: 'Lều vòm màu nâu nhạt dựng dưới tán rừng, nắng lốm đốm trên mái lều và nền cỏ',
  },
  {
    file: 'm-mep-leu',
    w: 1200,
    h: 800,
    alt: 'Cận cảnh mép lớp vỏ ngoài của lều trải sát nền đất phủ lá khô, trên vải in logo hãng lều',
  },
  {
    file: 'm-dong-coc',
    w: 1200,
    h: 800,
    alt: 'Một người dùng búa đóng cọc giữ dây căng của lều xuống nền đất',
  },
  {
    file: 'm-bep-lua',
    w: 1200,
    h: 800,
    alt: 'Bếp lửa và ấm nước trên giá ban đêm, đèn nhỏ hắt ánh vàng xuống nền sỏi',
  },
  {
    file: 'm-goc-choi',
    w: 1200,
    h: 800,
    alt: 'Máy chơi game cầm tay đặt trên bàn gỗ trong lều',
  },
  {
    file: 'm-hoang-hon',
    size: 'wide',
    w: 1200,
    h: 800,
    alt: 'Bãi cỏ rộng lúc hoàng hôn, vài chiếc lều và xe đỗ, dãy núi xa phía chân trời',
  },
  {
    file: 'm-mai-vai',
    size: 'wide',
    w: 1200,
    h: 800,
    alt: 'Cận cảnh các lớp vải mái lều chồng lên nhau trong ánh sáng dịu',
  },
];

export default function ShelterPage() {
  return (
    <div className={notoSansJp.variable}>
      <ExploreHero
        id="shelter-title"
        img={IMG}
        alt="Cận cảnh mái lều vòm màu xám giữa rừng cây"
        title="Lều – The Shelter"
        sub="Rộng rãi, ấm áp, riêng tư"
      />

      <p className="camp-intro reveal">
        Một chiếc lều cắm trại thường có hai lớp: lớp vỏ ngoài chống mưa gió, và phòng ngủ bên trong thoáng khí. Thêm
        một tấm tarp phía trước là có thêm một phòng khách ngoài trời.
      </p>

      <ExploreRows label="Ngoại thất và nội thất lều" rows={ROWS} />

      <ExploreWords sub="Những chữ thường gặp trên hướng dẫn dựng lều và đồ camping." words={WORDS} />

      <ExploreGallery img={IMG} items={GALLERY} />

      <PageEnd id="shelter-end-title" title="Còn thắc mắc về lều?" />
    </div>
  );
}
