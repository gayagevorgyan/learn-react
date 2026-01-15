import Button from "../components/Button";
import { CardData } from "../types";

export const cardData: CardData[] = [
  {
    src: "https://image-tc.galaxy.tf/wijpeg-16xv2qpbhrnzsmnlj5u5kq9ag/times-square-new-york-city-area-hotels.jpg",
    title: "card-one",
    price: "1000$",
    bodyData: "This card is better",
  },
  {
    src: "https://assets.milestoneinternet.com/cdn-cgi/image/f=auto/highgate-hotels/the-muse-new-york-159951/siteimages/the-disney-store-times-square-in-new-york.png?width=600&height=450",
    title: "card-two",
    price: "2000$",
    bodyData: "This card is bad",
  },
  {
    src: "https://static.vecteezy.com/vite/assets/photo-masthead-375-BoK_p8LG.webp",
    title: "card-three",
    price: "1500$",
    bodyData: (
      <div>
        <p>
          third card <b>is bold</b>
        </p>
        <Button size="sm" variant="secondary" onClick={() => {}}>
          small button
        </Button>
      </div>
    ),
  },
];
