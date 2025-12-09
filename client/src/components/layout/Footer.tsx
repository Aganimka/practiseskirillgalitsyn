import { Card, CardContent } from "@/components/ui/card";

const contactCards = [
  {
    label: "Phone",
    content: "+7 (499) 350-66-04",
    type: "phone",
  },
  {
    label: "Socials",
    content: null,
    type: "socials",
  },
  {
    label: "Address",
    content: "Dubininskaya Ulitsa, 96, Moscow, Russia, 115093",
    type: "address",
  },
  {
    label: "Working Hours",
    content: "24 hours a day",
    type: "hours",
  },
];

export const Footer = () => {
  return (
    <footer className="w-full flex flex-col items-start gap-10 py-20 px-10 max-w-[1440px] mx-auto">
      <h2 className="font-bold text-txtblack text-[64px] leading-[70.4px] [font-family:'Montserrat',Helvetica] tracking-[0]">
        Contact
      </h2>

      <div className="w-full flex flex-col items-start gap-8">
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8">
          {contactCards.map((card, index) => (
            <Card
              key={index}
              className={`bg-light-grey border-0 rounded-xl ${
                card.type === "socials" || card.type === "hours"
                  ? "lg:max-w-[548px] lg:justify-self-end"
                  : ""
              }`}
            >
              <CardContent className="flex flex-col items-start gap-4 p-8">
                <div className="[font-family:'Montserrat',Helvetica] font-medium text-txtgrey text-xl tracking-[0] leading-[26px] whitespace-nowrap">
                  {card.label}
                </div>

                {card.type === "socials" ? (
                  <div className="flex items-start gap-4 h-[43px]">
                    <a href="https://t.me" target="_blank" rel="noopener noreferrer" className="relative w-[38px] h-[38px] hover:opacity-80 transition-opacity">
                      <img
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[38px] h-[38px]"
                        alt="Telegram"
                        src="/figmaAssets/vector.svg"
                      />
                    </a>
                    <a href="https://wa.me" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                      <img
                        className="w-[43px] h-[43px]"
                        alt="WhatsApp"
                        src="/figmaAssets/ic-whatsapp.svg"
                      />
                    </a>
                  </div>
                ) : (
                  <div className="w-full [font-family:'Montserrat',Helvetica] font-semibold text-txtblack text-[40px] tracking-[0] leading-[44px]">
                    {card.content}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <img
          className="w-full h-[350px] rounded-xl object-cover"
          alt="Map"
          src="/figmaAssets/map.png"
        />
      </div>
    </footer>
  );
};
