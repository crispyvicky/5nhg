import type { StaticImageData } from 'next/image';

import v1HomeHero from '../../public/images/v1/home-hero.jpg';
import v1HomeNetwork from '../../public/images/v1/home-network.jpg';
import v1HomeQuality from '../../public/images/v1/home-quality.jpg';
import v1HomePeople from '../../public/images/v1/home-people.jpg';
import v1AboutHero from '../../public/images/v1/about-hero.jpg';
import v1AboutStory from '../../public/images/v1/about-story.jpg';
import v1ProductsHero from '../../public/images/v1/products-hero.jpg';
import v1ProductsApi from '../../public/images/v1/products-api.jpg';
import v1ProductsInter from '../../public/images/v1/products-intermediates.jpg';
import v1ProductsPellets from '../../public/images/v1/products-pellets.jpg';
import v1CapHero from '../../public/images/v1/capabilities-hero.jpg';
import v1CapSide from '../../public/images/v1/capabilities-side.jpg';
import v1ContactHero from '../../public/images/v1/contact-hero.jpg';

import v2HomeHero from '../../public/images/v2/home-hero.jpg';
import v2HomeNetwork from '../../public/images/v2/home-network.jpg';
import v2HomeQuality from '../../public/images/v2/home-quality.jpg';
import v2HomePeople from '../../public/images/v2/home-people.jpg';
import v2AboutHero from '../../public/images/v2/about-hero.jpg';
import v2AboutStory from '../../public/images/v2/about-story.jpg';
import v2ProductsHero from '../../public/images/v2/products-hero.jpg';
import v2ProductsApi from '../../public/images/v2/products-api.jpg';
import v2ProductsInter from '../../public/images/v2/products-intermediates.jpg';
import v2ProductsPellets from '../../public/images/v2/products-pellets.jpg';
import v2CapHero from '../../public/images/v2/capabilities-hero.jpg';
import v2CapSide from '../../public/images/v2/capabilities-side.jpg';
import v2ContactHero from '../../public/images/v2/contact-hero.jpg';

import v3HomeHero from '../../public/images/v3/home-hero.jpg';
import v3HomeNetwork from '../../public/images/v3/home-network.jpg';
import v3HomeQuality from '../../public/images/v3/home-quality.jpg';
import v3HomePeople from '../../public/images/v3/home-people.jpg';
import v3AboutHero from '../../public/images/v3/about-hero.jpg';
import v3AboutStory from '../../public/images/v3/about-story.jpg';
import v3ProductsHero from '../../public/images/v3/products-hero.jpg';
import v3ProductsApi from '../../public/images/v3/products-api.jpg';
import v3ProductsInter from '../../public/images/v3/products-intermediates.jpg';
import v3ProductsPellets from '../../public/images/v3/products-pellets.jpg';
import v3CapHero from '../../public/images/v3/capabilities-hero.jpg';
import v3CapSide from '../../public/images/v3/capabilities-side.jpg';
import v3ContactHero from '../../public/images/v3/contact-hero.jpg';

import v4HomeHero from '../../public/images/v4/home-hero.jpg';
import v4HomeNetwork from '../../public/images/v4/home-network.jpg';
import v4HomeQuality from '../../public/images/v4/home-quality.jpg';
import v4HomePeople from '../../public/images/v4/home-people.jpg';
import v4AboutHero from '../../public/images/v4/about-hero.jpg';
import v4AboutStory from '../../public/images/v4/about-story.jpg';
import v4ProductsHero from '../../public/images/v4/products-hero.jpg';
import v4ProductsApi from '../../public/images/v4/products-api.jpg';
import v4ProductsInter from '../../public/images/v4/products-intermediates.jpg';
import v4ProductsPellets from '../../public/images/v4/products-pellets.jpg';
import v4CapHero from '../../public/images/v4/capabilities-hero.jpg';
import v4CapSide from '../../public/images/v4/capabilities-side.jpg';
import v4ContactHero from '../../public/images/v4/contact-hero.jpg';

import v5HomeHero from '../../public/images/v5/home-hero.jpg';
import v5HomeNetwork from '../../public/images/v5/home-network.jpg';
import v5HomeQuality from '../../public/images/v5/home-quality.jpg';
import v5HomePeople from '../../public/images/v5/home-people.jpg';
import v5AboutHero from '../../public/images/v5/about-hero.jpg';
import v5AboutStory from '../../public/images/v5/about-story.jpg';
import v5ProductsHero from '../../public/images/v5/products-hero.jpg';
import v5ProductsApi from '../../public/images/v5/products-api.jpg';
import v5ProductsInter from '../../public/images/v5/products-intermediates.jpg';
import v5ProductsPellets from '../../public/images/v5/products-pellets.jpg';
import v5CapHero from '../../public/images/v5/capabilities-hero.jpg';
import v5CapSide from '../../public/images/v5/capabilities-side.jpg';
import v5ContactHero from '../../public/images/v5/contact-hero.jpg';

import landingHero from '../../public/images/landing/hero.jpg';

export type Img = { src: StaticImageData; alt: string };

export type ImageSet = {
  homeHero: Img;
  homeNetwork: Img;
  homeQuality: Img;
  homePeople: Img;
  aboutHero: Img;
  aboutStory: Img;
  productsHero: Img;
  apis: Img;
  intermediates: Img;
  pellets: Img;
  capabilitiesHero: Img;
  capabilitiesSide: Img;
  contactHero: Img;
};

export const images: Record<'v1' | 'v2' | 'v3' | 'v4' | 'v5', ImageSet> = {
  v1: {
    homeHero: { src: v1HomeHero, alt: 'Travertine and glass research pavilion in a desert garden at golden hour, a scientist at a stone bench' },
    homeNetwork: { src: v1HomeNetwork, alt: 'Aerial view of a sand-coloured logistics campus at sunrise with a lone delivery truck' },
    homeQuality: { src: v1HomeQuality, alt: 'Beaker, volumetric flask and brass balance on a travertine slab in window light' },
    homePeople: { src: v1HomePeople, alt: 'Pharmacist in a cream linen coat and rust scarf in a sunlit stone atrium' },
    aboutHero: { src: v1AboutHero, alt: 'Three colleagues talking beside a long travertine table in a sunlit stone hall' },
    aboutStory: { src: v1AboutStory, alt: 'Daughter helping her elderly father with his medicine by a sunny window' },
    productsHero: { src: v1ProductsHero, alt: 'Ceramic jar, glass vial, tablets and an orange capsule on a stone ledge' },
    apis: { src: v1ProductsApi, alt: 'White crystalline powder in a stoneware dish with a brass spoon' },
    intermediates: { src: v1ProductsInter, alt: 'Gloved hand pouring amber liquid into a round-bottom flask' },
    pellets: { src: v1ProductsPellets, alt: 'Cream and orange pellets spilling from a clear capsule onto travertine' },
    capabilitiesHero: { src: v1CapHero, alt: 'Technician inspecting a sample in a warm cleanroom overlooking the desert' },
    capabilitiesSide: { src: v1CapSide, alt: 'Linen document folder, fountain pen and orange coffee cup on stone' },
    contactHero: { src: v1ContactHero, alt: 'Curved travertine reception desk, olive tree and a rust lounge chair' },
  },
  v2: {
    homeHero: { src: v2HomeHero, alt: 'Giant orange and white capsule floating over an electric blue backdrop' },
    homeNetwork: { src: v2HomeNetwork, alt: 'Blue felt world map with orange containers, toy planes and glass vials' },
    homeQuality: { src: v2HomeQuality, alt: 'Orange-gloved hand holding a test tube of blue liquid' },
    homePeople: { src: v2HomePeople, alt: 'Smiling scientist with orange safety glasses against a cobalt wall' },
    aboutHero: { src: v2AboutHero, alt: 'Young team laughing around a table covered in orange sticky notes' },
    aboutStory: { src: v2AboutStory, alt: 'Boy in a lab coat holding an orange test tube with his grandmother' },
    productsHero: { src: v2ProductsHero, alt: 'Orange, white and blue capsules and tablets arranged in a spiral' },
    apis: { src: v2ProductsApi, alt: 'Mound of white crystalline powder on an orange plate over blue' },
    intermediates: { src: v2ProductsInter, alt: 'Three flasks of orange, clear and blue liquid with an orange splash' },
    pellets: { src: v2ProductsPellets, alt: 'Orange and white micro-pellets bursting from an open capsule' },
    capabilitiesHero: { src: v2CapHero, alt: 'Worker in orange gloves checking cartons on a blue packaging line' },
    capabilitiesSide: { src: v2CapSide, alt: 'Orange-gloved hand placing a vial on a tower of medicine boxes' },
    contactHero: { src: v2ContactHero, alt: 'Orange telephone handset, tied envelopes and a paper plane on blue' },
  },
  v3: {
    homeHero: { src: v3HomeHero, alt: 'Titanium and orange capsule floating in black with an orange reflection' },
    homeNetwork: { src: v3HomeNetwork, alt: 'Black mesh globe with orange light paths linking three hubs' },
    homeQuality: { src: v3HomeQuality, alt: 'Titanium tablet cut open to reveal a layered orange core' },
    homePeople: { src: v3HomePeople, alt: 'Process engineer in a black technical suit lit by orange light' },
    aboutHero: { src: v3AboutHero, alt: 'Dark headquarters with titanium fins and a band of orange light at night' },
    aboutStory: { src: v3AboutStory, alt: 'Doctor holding a glowing amber vial by a rainy night window' },
    productsHero: { src: v3ProductsHero, alt: 'Titanium vial, orange capsule form and pellet canister on black' },
    apis: { src: v3ProductsApi, alt: 'Faceted clear crystal with an orange glow on black' },
    intermediates: { src: v3ProductsInter, alt: 'Glass coil of glowing orange liquid around a titanium reactor' },
    pellets: { src: v3ProductsPellets, alt: 'Titanium and orange pellets pouring from a canister into a capsule' },
    capabilitiesHero: { src: v3CapHero, alt: 'Dark automation hall with robotic arms and orange floor lights' },
    capabilitiesSide: { src: v3CapSide, alt: 'Black-gloved hand holding an orange vial in a beam of light' },
    contactHero: { src: v3ContactHero, alt: 'Black reception counter with titanium edge and an orange light line' },
  },
  v4: {
    homeHero: { src: v4HomeHero, alt: 'Scientist in a concrete corridor walking toward an orange door' },
    homeNetwork: { src: v4HomeNetwork, alt: 'Cargo ship of grey containers with a single orange container' },
    homeQuality: { src: v4HomeQuality, alt: 'Grid of empty vials with one filled with orange liquid' },
    homePeople: { src: v4HomePeople, alt: 'Researcher with safety goggles and an orange lanyard' },
    aboutHero: { src: v4AboutHero, alt: 'Crowd on a crosswalk from above with one orange umbrella' },
    aboutStory: { src: v4AboutStory, alt: 'Weathered hands holding an orange pill bottle' },
    productsHero: { src: v4ProductsHero, alt: 'Grid of white tablets on concrete with one orange tablet' },
    apis: { src: v4ProductsApi, alt: 'Crystalline powder with an orange measuring scoop' },
    intermediates: { src: v4ProductsInter, alt: 'Industrial pipes with a single orange valve wheel' },
    pellets: { src: v4ProductsPellets, alt: 'Opened capsule spilling orange pellets onto concrete' },
    capabilitiesHero: { src: v4CapHero, alt: 'Brutalist research building with one glowing orange window' },
    capabilitiesSide: { src: v4CapSide, alt: 'Gloved hands sealing a shipping box with orange tape' },
    contactHero: { src: v4ContactHero, alt: 'Orange rotary telephone beside a stack of envelopes' },
  },
  v5: {
    homeHero: { src: v5HomeHero, alt: 'Frosted glass molecule in lilac, mint and orange floating in soft light' },
    homeNetwork: { src: v5HomeNetwork, alt: 'Cargo ship leaving a misty harbour city at a pastel sunrise' },
    homeQuality: { src: v5HomeQuality, alt: 'Smiling scientist in a mint coat pipetting against a lilac wall' },
    homePeople: { src: v5HomePeople, alt: 'Smiling elderly man in a lilac sweater holding a mint mug' },
    aboutHero: { src: v5AboutHero, alt: 'Airy white atrium with lilac and mint glass and an orange sofa' },
    aboutStory: { src: v5AboutStory, alt: 'Mother holding her toddler, who reaches for a soap bubble' },
    productsHero: { src: v5ProductsHero, alt: 'Lilac, mint and orange capsules on pastel plinths' },
    apis: { src: v5ProductsApi, alt: 'Delicate translucent crystals lit in lilac and mint' },
    intermediates: { src: v5ProductsInter, alt: 'Lilac, mint and orange liquid clouds swirling in water' },
    pellets: { src: v5ProductsPellets, alt: 'Pastel pellets pouring through fingers onto a lilac surface' },
    capabilitiesHero: { src: v5CapHero, alt: 'Worker in a mint vest scanning a parcel in a bright warehouse' },
    capabilitiesSide: { src: v5CapSide, alt: 'Two colleagues smiling at a tablet beside a lilac wall' },
    contactHero: { src: v5ContactHero, alt: 'Curved mint sofa with lilac cushions and an orange side table' },
  },
};

export const landingImage: Img = {
  src: landingHero,
  alt: 'Ribbons of molten orange light flowing through a dark navy void',
};
