import { notoSansJp } from '@/lib/fonts';
import PageEnd from '@/components/PageEnd';
import { ExploreGallery, ExploreHero, ExploreRows, ExploreWords } from '@/components/Explore';

const IMG = '/images/bai-cam-trai';
const DESCRIPTION = 'Bãi cắm trại ở Nhật: ba kiểu bãi thường gặp và vài chữ nên biết trên biển báo, nội quy.';

export const metadata = {
  title: 'Bãi cắm trại',
  description: DESCRIPTION,
  alternates: { canonical: '/campsites' },
  openGraph: {
    url: '/campsites',
    title: 'Bãi cắm trại | Camp Nhà Thỏ',
    description: DESCRIPTION,
    images: [
      {
        url: '/images/og-bai-cam-trai.jpg',
        width: 1200,
        height: 630,
        alt: 'Nhiều chiếc lều dựng trên bãi cỏ, núi mây phủ phía sau',
      },
    ],
  },
  twitter: {
    title: 'Bãi cắm trại | Camp Nhà Thỏ',
    description: DESCRIPTION,
    images: ['/images/og-bai-cam-trai.jpg'],
  },
};

const KINDS = [
  {
    no: '01',
    title: 'Ven hồ',
    src: `${IMG}/ven-ho.webp`,
    alt: 'Chiếc lều lớn màu be dựng trên bãi cỏ sát mép hồ, đồi rừng phía sau',
    lead: 'Lều dựng sát mép nước. Sáng sớm mặt hồ phẳng lặng, sương mỏng phủ quanh chân núi.',
    note: 'Bãi ven hồ thường là thảm cỏ rộng và bằng. Gần mặt nước nên sáng ra hay có sương, cỏ ướt, một đôi dép đi trong bãi sẽ tiện hơn giày vải.',
  },
  {
    no: '02',
    title: 'Cao nguyên',
    src: `${IMG}/cao-nguyen.webp`,
    alt: 'Đồng cỏ trên cao nhìn xuống thung lũng, các dãy núi xa mờ trong mây',
    lead: 'Trên cao, trời rộng và gần. Có những sáng thức dậy thấy biển mây trải dưới chân.',
    note: 'Càng lên cao nhiệt độ càng giảm, nên đêm ở cao nguyên lạnh hơn dưới thành phố khá nhiều, kể cả giữa mùa hè. Áo ấm là thứ không nên quên.',
  },
  {
    no: '03',
    title: 'Rừng và suối',
    src: `${IMG}/rung-suoi.webp`,
    alt: 'Dòng suối nước trong chảy qua bãi đá, cỏ xanh mọc ven bờ',
    lead: 'Tán cây che nắng mùa hè, tiếng suối chảy đều suốt đêm.',
    note: 'Trong rừng, trời tối sớm hơn ngoài đồng trống. Đèn đeo trán và giày kín mũi giúp đi lại dễ hơn khi trời đã tối.',
  },
];

const WORDS = [
  {
    jp: '管理棟',
    read: 'kanritō',
    vi: 'Nhà quản lý',
    text: 'Nơi làm thủ tục khi đến, hỏi nội quy của bãi, mua củi hoặc đá lạnh.',
  },
  {
    jp: '区画サイト',
    read: 'kukaku saito',
    vi: 'Ô dựng lều',
    text: (
      <>
        Mỗi nhóm một ô có ranh giới riêng. Còn <span lang="ja">フリーサイト</span> (furī saito) là khu tự do, dựng ở đâu
        trong phạm vi cho phép.
      </>
    ),
  },
  {
    jp: '炊事場',
    read: 'suijiba',
    vi: 'Khu rửa và nấu chung',
    text: 'Có bồn nước để rửa rau, rửa nồi. Nhiều bãi không cho đổ dầu mỡ thừa xuống bồn.',
  },
  {
    jp: '直火禁止',
    read: 'jikabi kinshi',
    vi: 'Cấm đốt lửa thẳng trên đất',
    text: 'Lửa trại phải dùng bếp có chân, kê cách mặt cỏ. Phần lớn các bãi đều theo quy định này.',
  },
  {
    jp: '消灯時間',
    read: 'shōtō jikan',
    vi: 'Giờ yên lặng ban đêm',
    text: 'Thường khoảng 21–22 giờ, tuỳ bãi. Sau giờ này nói nhỏ, tắt nhạc, hạn chế đèn chiếu ra ngoài.',
  },
  {
    jp: 'ゴミの分別',
    read: 'gomi no bunbetsu',
    vi: 'Phân loại rác',
    text: 'Mỗi bãi một quy định: có bãi nhận rác đã phân loại, có bãi yêu cầu mang rác về.',
  },
];

const GALLERY = [
  {
    file: 'm-bien-may',
    size: 'big',
    w: 1200,
    h: 1200,
    alt: 'Biển mây trải dài dưới chân đồi rừng, một đỉnh núi xa nhô lên giữa trời',
  },
  {
    file: 'm-suoi',
    size: 'wide',
    w: 1200,
    h: 800,
    alt: 'Nước suối trong vắt chảy qua lòng đá, cỏ dại mọc sát mép nước',
  },
  {
    file: 'm-bai-co',
    w: 1200,
    h: 800,
    alt: 'Những chiếc lều nhiều màu và xe kéo đồ trên bãi cỏ, cây lớn phía sau',
  },
  {
    file: 'm-leu-cay',
    w: 1200,
    h: 800,
    alt: 'Mái tarp căng trên bãi cỏ dốc nhẹ, hàng cây xanh và trời nhiều mây',
  },
  {
    file: 'm-ngua',
    w: 1200,
    h: 800,
    alt: 'Một con bò nâu gặm cỏ trên đồng cỏ cao, sương mù phủ phía sau',
  },
  {
    file: 'm-dem',
    w: 1200,
    h: 800,
    alt: 'Lều mái vòm sáng đèn giữa đêm tối, bên trong có bàn ghế và bếp',
  },
];

export default function CampgroundsPage() {
  return (
    <div className={notoSansJp.variable}>
      <ExploreHero
        id="camp-title"
        img={IMG}
        alt="Nhiều chiếc lều và mái che dựng trên bãi cỏ rộng, núi rừng phủ mây phía sau"
        title="Bãi cắm trại"
        sub="Yên tĩnh, thoáng đãng, gần thiên nhiên"
      />

      <p className="camp-intro reveal">
        Ở Nhật, bãi cắm trại (<span lang="ja">キャンプ場</span>, kyanpujō) là khu đất được chia riêng cho việc dựng lều,
        có nhà quản lý, nhà vệ sinh, chỗ rửa và nội quy riêng. Mỗi bãi một vẻ: có bãi nằm sát mặt hồ, có bãi trên đồng
        cỏ cao, có bãi khuất trong rừng.
      </p>

      <section className="wrap camp-map" aria-labelledby="map-title">
        <h2 id="map-title" className="camp-heading">
          Khu vực
        </h2>
        <p className="camp-sub">Các bãi nằm rải rác quanh Tokyo, dưới chân núi và trên cao nguyên miền trung.</p>
        <img
          className="camp-map__img"
          src={`${IMG}/ban-do.webp`}
          alt="Bản đồ vùng quanh Tokyo và miền trung Nhật Bản, chấm trắng là các bãi cắm trại, chấm rỗng là vài điểm du lịch, có Tokyo và núi Phú Sĩ để định hướng"
          width="2400"
          height="1710"
          loading="lazy"
        />
        <p className="camp-note">Vị trí mang tính tham khảo.</p>
      </section>

      <ExploreRows label="Ba kiểu bãi" rows={KINDS} />

      <ExploreWords sub="Những chữ thường gặp trên biển báo và nội quy ở bãi cắm trại." words={WORDS} />

      <ExploreGallery img={IMG} items={GALLERY} />

      <PageEnd id="camp-end-title" title="Chưa tìm thấy bãi ưng ý?" />
    </div>
  );
}
