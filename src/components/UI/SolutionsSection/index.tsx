'use client';
import Image from 'next/image';
import {
  Wrapper,
  Inner,
  Header,
  Offers,
  OfferCard,
  ImageCtn,
  Stack,
  FrontShot,
  BackShot,
  Tag,
  TextCtn,
} from './styles';
import MaskText from '@/components/Common/MaskText';
import { useIsMobile } from '../../../../libs/useIsMobile';
import {
  desktopHeaderPhrases,
  desktopParagraphPhrase,
  mobileParagraphPhrase,
  offers,
} from './constants';

const OfferVisual = ({
  offer,
}: {
  offer: (typeof offers)[number];
}) => (
  <ImageCtn>
    <Stack>
      <BackShot>
        <Image
          src={offer.back}
          alt={offer.backAlt}
          fill
          sizes="(max-width: 768px) 70vw, 22vw"
          quality={88}
        />
      </BackShot>
      <FrontShot>
        <Image
          src={offer.front}
          alt={offer.frontAlt}
          fill
          sizes="(max-width: 768px) 80vw, 28vw"
          quality={90}
        />
        <Tag>{offer.tag}</Tag>
      </FrontShot>
    </Stack>
  </ImageCtn>
);

const SolutionsSection = () => {
  const isMobile = useIsMobile();
  return (
    <Wrapper>
      <Inner>
        <Header>
          <MaskText phrases={desktopHeaderPhrases} tag="h1" />

          {isMobile ? (
            <MaskText phrases={mobileParagraphPhrase} tag="p" />
          ) : (
            <MaskText phrases={desktopParagraphPhrase} tag="p" />
          )}
        </Header>
        <Offers $ratio="70-30">
          {offers.slice(0, 2).map((offer) => (
            <OfferCard key={offer.title}>
              <OfferVisual offer={offer} />
              <TextCtn>
                <MaskText phrases={new Array(offer.title)} tag="h2" />
                <p>{offer.details}</p>
              </TextCtn>
            </OfferCard>
          ))}
        </Offers>
        <Offers $ratio="40-60">
          {offers.slice(2, 4).map((offer) => (
            <OfferCard key={offer.title}>
              <OfferVisual offer={offer} />
              <TextCtn>
                <MaskText phrases={new Array(offer.title)} tag="h2" />
                <p>{offer.details}</p>
              </TextCtn>
            </OfferCard>
          ))}
        </Offers>
      </Inner>
    </Wrapper>
  );
};

export default SolutionsSection;
