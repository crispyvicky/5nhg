'use client';
import Image from 'next/image';
import big_banner from '../../../../public/images/big_banner.png';
import featured_mobile_banner from '../../../../public/images/featured_mobile_banner.png';
import ParallaxText from '@/components/Common/ParallaxImages';
import partners_image from '../../../../public/images/partners_strip.png';
import { Wrapper, Inner, ImageContainer, ParallaxImages, Div } from './styles';
import RevealCover from '@/components/Common/RevealCover';
import { useIsMobile } from '../../../../libs/useIsMobile';
export const imageVariants = {
  hidden: {
    scale: 1.6,
  },
  visible: {
    scale: 1,
    transition: {
      duration: 1.4,
      ease: [0.6, 0.05, -0.01, 0.9],
      delay: 0.2,
    },
  },
};

const Featured = () => {
  const isMobile = useIsMobile();
  return (
    <Wrapper>
      <Inner>
        <ImageContainer>
          <RevealCover />
          <Div
            variants={imageVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ amount: 0.25, once: true }}
          >
            {isMobile ? (
              <Image
                src={featured_mobile_banner}
                alt="NHG Pharma — care across generations"
                fill
                sizes="(max-width: 768px) 90vw, 85rem"
                quality={90}
                priority
              />
            ) : (
              <Image
                src={big_banner}
                alt="NHG Pharma — care across generations"
                fill
                sizes="(max-width: 768px) 90vw, 85rem"
                quality={90}
                priority
              />
            )}
          </Div>
        </ImageContainer>
        <h2>Connected across global healthcare markets</h2>
        <ParallaxImages>
          <ParallaxText baseVelocity={-4}>
            <Image
              src={partners_image}
              alt="NHG Pharma partner network"
              width={1720}
              height={120}
              sizes="1720px"
              style={{ width: 'auto', maxWidth: 'none', height: 'clamp(3.25rem, 7vw, 5rem)' }}
            />
          </ParallaxText>
        </ParallaxImages>
      </Inner>
    </Wrapper>
  );
};

export default Featured;
