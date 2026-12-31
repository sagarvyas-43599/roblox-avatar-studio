import React, { useId } from 'react';
import Svg, { Circle, Defs, Ellipse, LinearGradient, Path, Rect, Stop } from 'react-native-svg';
import { CatalogItem } from '../data/catalog';

export function ProductIllustration({
  item,
  width = 112,
  height = 112,
}: {
  item: CatalogItem;
  width?: number;
  height?: number;
}) {
  const primary = item.colors[0];
  const shadow = item.colors[1];
  const gradientId = `product${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const frontId = `${gradientId}Front`;
  const edgeId = `${gradientId}Edge`;
  const skinPreviewId = `${gradientId}SkinPreview`;
  const frontFill = `url(#${frontId})`;
  const edgeFill = `url(#${edgeId})`;
  let artwork: React.ReactNode;

  if (item.category === 'Shirts' && item.id === 'shirt-sweater') {
    artwork = (
      <>
        <Path d="M43 20 53 12h14l10 8 21 15-10 15-12-9v44H34V41l-12 9-10-15 21-15Z" fill={frontFill} stroke="#FFFFFF75" strokeWidth="1.3" />
        <Path d="M70 31 76 35v39h-8V38Z" fill={edgeFill} opacity={0.68} />
        <Path d="m43 20 7 11 10 7 10-7 7-11-10-8H53Z" fill={edgeFill} />
        <Path d="M51 12q9 12 19 0" fill="none" stroke="#FFFFFFB0" strokeWidth="2.4" />
        <Path d="M43 34 32 42l8 13 10-7v35m21-49 12 8-8 13-10-7v35" fill="none" stroke="#FFFFFF8A" strokeWidth="2" />
        <Path d="M37 78v7m5-7v7m37-7v7m5-7v7" stroke={shadow} strokeWidth="1.5" />
        <Path d="M40 89h43v7H40Z" fill={edgeFill} />
        <Path d="M50 46q10 3 20 0m-20 7q10 3 20 0m-20 7q10 3 20 0m-20 7q10 3 20 0" fill="none" stroke="#FFFFFF55" strokeWidth="1.3" />
      </>
    );
  } else if (item.category === 'Shirts') {
    artwork = (
      <>
        <Path d="M43 19 54 12h12l11 7 20 12-10 15-11-6v50H34V40l-11 6-10-15 20-12Z" fill={frontFill} stroke="#FFFFFF65" strokeWidth="1.2" />
        <Path d="M72 37 78 40v45h-9V40Z" fill={edgeFill} opacity={0.65} />
        <Path d="m43 19 5 10 12 7 12-7 5-10-11-7H54Z" fill={edgeFill} />
        <Path d="M39 26 25 34l8 12 10-7v46" fill="none" stroke="#FFFFFF72" strokeWidth="2" />
        <Path d="M42 43v41m31-37v36" stroke="#FFFFFF40" strokeWidth="2.5" strokeLinecap="round" />
        <Path d="M49 14q12 17 24 0" fill="none" stroke="#FFFFFFA0" strokeWidth="2.5" />
        <Rect x="52" y="46" width="17" height="20" rx="3" fill={edgeFill} stroke="#FFFFFF65" strokeWidth="1" />
        <Path d="M54 48v15" stroke="#FFFFFF70" strokeWidth="2" strokeLinecap="round" />
        {item.id === 'shirt-chill' ? (
          <>
            <Circle cx="60" cy="56" r="6" fill="#F2B84B" />
            <Path d="m54 63 5-6 4 4 4-6" fill="none" stroke="#FFF1C5" strokeWidth="1.8" strokeLinecap="round" />
          </>
        ) : null}
      </>
    );
  } else if (item.category === 'Pants' && item.id.includes('shorts')) {
    artwork = (
      <>
        <Path d="M34 22h52l5 56-8 12H63l-3-30-4 30H35l-7-12Z" fill={frontFill} stroke="#FFFFFF58" strokeWidth="1.3" />
        <Path d="M60 25h23l5 49-7 10H64l-4-24Z" fill={edgeFill} opacity={0.55} />
        <Path d="M36 31h17m18 0h14M60 27v33m-23 4h15m17 0h13" stroke="#FFFFFF85" strokeWidth="2" strokeLinecap="round" />
        <Path d="M35 78h22m8 0h22" stroke={shadow} strokeWidth="2.5" />
      </>
    );
  } else if (item.category === 'Pants') {
    artwork = (
      <>
        <Path d="M35 14h50l7 78H69L60 54 51 92H28Z" fill={frontFill} stroke="#FFFFFF48" strokeWidth="1.2" />
        <Path d="M60 16h24l6 76H69L60 54Z" fill={edgeFill} opacity={0.48} />
        <Path d="M37 22 33 82m10-58-4 60M60 20v33m20-29 5 55" fill="none" stroke="#FFFFFF55" strokeWidth="2.2" strokeLinecap="round" />
        <Path d="M34 34h17m18 0h16M35 89h15m21 0h14" stroke={shadow} strokeWidth="2" opacity={0.75} />
        <Path d="M53 16h14l-2 10H55Z" fill={edgeFill} />
        <Circle cx="60" cy="21" r="2" fill="#FFF2B0" />
      </>
    );
  } else if (
    item.category === 'Shoes' &&
    (item.id.includes('boots') || item.id.includes('hikers') || item.id.includes('walkers'))
  ) {
    artwork = (
      <>
        <Path d="M32 22h28v30q7 9 23 12 13 3 15 13v8H27q-12 0-12-10 0-8 9-11l8-5Z" fill={frontFill} stroke="#FFFFFF70" strokeWidth="1.5" />
        <Path d="M60 48q8 11 23 15 13 3 15 13v8H63Z" fill={edgeFill} opacity={0.72} />
        <Path d="M25 76h69v9H27q-8 0-8-5 0-3 6-4Z" fill="#E8EDF7" />
        <Path d="M38 31h17m-17 7h17m-17 7h15m-4-14 8 6m-8 1 8 6m-8 1 7 6" fill="none" stroke="#FFFFFFB0" strokeWidth="2.2" strokeLinecap="round" />
        <Path d="M31 56h24" stroke={shadow} strokeWidth="3" strokeLinecap="round" />
      </>
    );
  } else if (
    item.category === 'Shoes' &&
    (item.id.includes('slides') || item.id.includes('sandals'))
  ) {
    artwork = (
      <>
        <Path d="M28 66q10-11 24-8l34 7q13 3 12 13-1 8-15 8H34q-16 0-16-10 0-6 10-10Z" fill={frontFill} stroke="#FFFFFF80" strokeWidth="1.5" />
        <Path d="M28 74q8-10 18-9 13 1 22 10 9-8 20-7 7 1 10 6-2 12-15 12H34q-14 0-16-8Z" fill={edgeFill} stroke="#FFFFFFA0" strokeWidth="1.4" />
        <Path d="M28 72q17-12 37 2m4 0q13-11 27-4" fill="none" stroke="#FFFFFFC0" strokeWidth="5" strokeLinecap="round" />
        <Path d="M29 83h58" stroke="#FFFFFFB0" strokeWidth="1.5" strokeLinecap="round" />
      </>
    );
  } else if (item.category === 'Shoes' && item.id.includes('high-tops')) {
    artwork = (
      <>
        <Path d="M22 44h18l3-22h18l5 24q7 9 18 12l13 5q7 3 7 11v6H29q-15 0-15-13 0-13 8-23Z" fill={frontFill} stroke="#FFFFFF70" strokeWidth="1.4" />
        <Path d="M59 44q6 15 20 21l13 5q7 3 7 11v-4H66Z" fill={edgeFill} opacity={0.7} />
        <Path d="M18 75h78v7H29q-10 0-11-7Z" fill="#E8EDF7" />
        <Path d="M44 28h13m-13 6h14m-13 6h14m-7-10 7 5m-8 1 8 5m-8 1 7 5" fill="none" stroke="#FFFFFFB8" strokeWidth="2" strokeLinecap="round" />
        <Path d="M29 67h25" stroke="#FFFFFFB0" strokeWidth="2" strokeLinecap="round" />
      </>
    );
  } else if (item.category === 'Shoes') {
    artwork = (
      <>
        <Path d="M20 53h21q7 0 11-13l7 4q5 11 17 14l13 5q7 3 7 11v5H29q-15 0-15-13 0-8 6-13Z" fill={frontFill} stroke="#FFFFFF60" strokeWidth="1.2" />
        <Path d="M61 46q7 10 17 12l13 5q7 3 7 11v5H67Z" fill={edgeFill} opacity={0.66} />
        <Path d="M18 75h76v7H29q-10 0-11-7Z" fill="#E8EDF7" />
        <Path d="M51 49l11 8m-7-13 11 9m-7-14 10 8" fill="none" stroke="#FFFFFFB0" strokeWidth="2.7" strokeLinecap="round" />
        <Path d="M30 69h28m-28 4h19" stroke="#FFFFFFB0" strokeWidth="2" strokeLinecap="round" />
      </>
    );
  } else if (item.category === 'Gear' && item.id.includes('headphones')) {
    artwork = (
      <>
        <Path d="M29 60V49a31 31 0 0 1 62 0v11" fill="none" stroke={edgeFill} strokeWidth="13" strokeLinecap="round" />
        <Path d="M29 60V49a31 31 0 0 1 62 0v11" fill="none" stroke={frontFill} strokeWidth="8" strokeLinecap="round" />
        <Rect x="22" y="50" width="19" height="35" rx="8" fill={edgeFill} />
        <Rect x="79" y="50" width="19" height="35" rx="8" fill={edgeFill} />
        <Rect x="25" y="52" width="12" height="29" rx="6" fill={frontFill} />
        <Rect x="82" y="52" width="12" height="29" rx="6" fill={frontFill} />
        <Path d="M29 57v17m57-17v17" stroke="#FFFFFFA0" strokeWidth="2.5" strokeLinecap="round" />
      </>
    );
  } else if (item.category === 'Gear' && item.id.includes('skateboard')) {
    artwork = (
      <>
        <Path d="M22 51q0-9 10-12l55-11q11-2 14 7 3 10-7 13L39 61q-14 3-17-7Z" fill={frontFill} stroke="#FFFFFF70" strokeWidth="1.5" />
        <Path d="m33 47 50-10m-43 18 42-9" stroke="#FFFFFFA0" strokeWidth="2" strokeLinecap="round" />
        <Path d="M39 61v9m42-18 2 9" stroke={edgeFill} strokeWidth="3" />
        <Circle cx="39" cy="75" r="7" fill={edgeFill} stroke="#FFFFFF80" strokeWidth="1.5" />
        <Circle cx="83" cy="66" r="7" fill={edgeFill} stroke="#FFFFFF80" strokeWidth="1.5" />
        <Circle cx="39" cy="75" r="2" fill="#E8EDF7" />
        <Circle cx="83" cy="66" r="2" fill="#E8EDF7" />
      </>
    );
  } else if (item.category === 'Gear' && item.id.includes('sling')) {
    artwork = (
      <>
        <Path d="M35 32q2-12 15-12h14q13 0 16 13l8 13-9 6-7-10v42H33V42l-7 10-8-7Z" fill={frontFill} stroke="#FFFFFF70" strokeWidth="1.5" />
        <Path d="M46 24q-15 18-12 39m33-38q12 18 13 34" fill="none" stroke={edgeFill} strokeWidth="5" strokeLinecap="round" />
        <Rect x="41" y="52" width="38" height="25" rx="6" fill={edgeFill} stroke="#FFFFFF70" strokeWidth="1.2" />
        <Path d="M48 58h24m-24 5h24m-17-10v16" stroke="#FFFFFF90" strokeWidth="1.5" strokeLinecap="round" />
      </>
    );
  } else if (item.category === 'Gear') {
    artwork = (
      <>
        <Rect x="33" y="27" width="54" height="64" rx="12" fill={frontFill} stroke="#FFFFFF58" strokeWidth="1.2" />
        <Path d="M78 32 87 36v50l-9 5Z" fill={edgeFill} opacity={0.8} />
        <Path d="M43 31v-6a17 17 0 0 1 34 0v6M34 53h52" fill="none" stroke={edgeFill} strokeWidth="7" strokeLinecap="round" />
        <Rect x="46" y="51" width="27" height="28" rx="6" fill={edgeFill} stroke="#FFFFFF55" strokeWidth="1" />
        <Rect x="51" y="54" width="16" height="20" rx="4" fill={frontFill} />
        <Path d="M38 36v47" stroke="#FFFFFF7D" strokeWidth="3" strokeLinecap="round" />
        <Rect x="54" y="59" width="12" height="9" rx="3" fill="#FFFFFF85" />
      </>
    );
  } else if (item.category === 'Accessories' && item.id.includes('cap')) {
    artwork = (
      <>
        <Path d="M28 61q2-30 32-34 29 4 32 34l-14 9-11-8H46l-10 8Z" fill={frontFill} stroke="#FFFFFF70" strokeWidth="1.5" />
        <Path d="M18 65q19-7 39-2 19-5 45 4-7 12-29 12H39q-17 0-21-14Z" fill={edgeFill} stroke="#FFFFFF80" strokeWidth="1.5" />
        <Path d="M60 29v28m-18-22q18-11 36 0" fill="none" stroke="#FFFFFFA0" strokeWidth="2" strokeLinecap="round" />
        <Circle cx="60" cy="45" r="5" fill="#FFFFFF80" />
      </>
    );
  } else if (item.category === 'Accessories' && item.id.includes('watch')) {
    artwork = (
      <>
        <Path d="m44 27 7-14h18l7 14v56l-7 14H51l-7-14Z" fill={edgeFill} stroke="#FFFFFF70" strokeWidth="1.5" />
        <Rect x="35" y="34" width="50" height="45" rx="11" fill={frontFill} stroke="#FFFFFF90" strokeWidth="2" />
        <Rect x="42" y="41" width="36" height="31" rx="5" fill="#172334" stroke="#FFFFFF70" strokeWidth="1.5" />
        <Path d="M48 57h7l4-8 5 15 4-7h5" fill="none" stroke="#9CF0DD" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </>
    );
  } else if (item.category === 'Accessories' && item.id.includes('earrings')) {
    artwork = (
      <>
        <Path d="M36 22v29m48-29v29" stroke={edgeFill} strokeWidth="4" strokeLinecap="round" />
        <Circle cx="36" cy="25" r="6" fill={frontFill} stroke="#FFFFFF90" strokeWidth="1.5" />
        <Circle cx="84" cy="25" r="6" fill={frontFill} stroke="#FFFFFF90" strokeWidth="1.5" />
        <Path d="m36 51 9 10-9 14-9-14Zm48 0 9 10-9 14-9-14Z" fill={frontFill} stroke="#FFFFFFB0" strokeWidth="1.5" />
        <Path d="m36 56 4 5-4 7-4-7Zm48 0 4 5-4 7-4-7Z" fill="#FFF2B0" opacity={0.85} />
      </>
    );
  } else if (item.category === 'Hair') {
    artwork = (
      <>
        <Circle cx="60" cy="52" r="21" fill={`url(#${skinPreviewId})`} />
        <Path d="M36 54q-7-40 24-40 33 0 25 43l-4 33-11 6-10-28-11 28-12-6-5-36Z" fill={frontFill} stroke="#FFFFFF5E" strokeWidth="1.3" />
        <Path d="M41 46q2-26 21-27 21 0 23 25m-46 6-2 28m9-39q7-13 20-14m5 17q8 17 8 35m-30-28q4 23 1 43" fill="none" stroke={edgeFill} strokeWidth="4.5" strokeLinecap="round" />
        <Path d="M43 31q7-14 20-14" fill="none" stroke="#FFFFFFA0" strokeWidth="3" strokeLinecap="round" />
        <Circle cx="53" cy="53" r="1.8" fill="#30263B" />
        <Circle cx="67" cy="53" r="1.8" fill="#30263B" />
        <Path d="M55 64q5 4 10 0" fill="none" stroke="#A95855" strokeWidth="1.8" strokeLinecap="round" />
      </>
    );
  } else {
    artwork = (
      <>
        <Path d="M25 51q8-11 20-5l15 8 15-8q12-6 20 5l-8 12q-4 3-10 0l-17-7-17 7q-6 3-10 0Z" fill={frontFill} />
        <Rect x="29" y="46" width="31" height="23" rx="7" fill={edgeFill} stroke="#FFFFFFB0" strokeWidth="2.5" />
        <Rect x="60" y="46" width="31" height="23" rx="7" fill={edgeFill} stroke="#FFFFFFB0" strokeWidth="2.5" />
        <Path d="M34 49h17m15 0h17" stroke="#FFFFFFA0" strokeWidth="2" strokeLinecap="round" />
        <Path d="M60 55h0" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
      </>
    );
  }

  return (
    <Svg width={width} height={height} viewBox="0 0 120 110" accessibilityLabel={`${item.category} illustration`}>
      <Defs>
        <LinearGradient id={frontId} x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.48} />
          <Stop offset="22%" stopColor={primary} />
          <Stop offset="68%" stopColor={primary} />
          <Stop offset="100%" stopColor={shadow} />
        </LinearGradient>
        <LinearGradient id={edgeId} x1="0%" y1="0%" x2="100%" y2="0%">
          <Stop offset="0%" stopColor={primary} />
          <Stop offset="100%" stopColor={shadow} />
        </LinearGradient>
        <LinearGradient id={skinPreviewId} x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#F9D8B9" />
          <Stop offset="100%" stopColor="#B97754" />
        </LinearGradient>
      </Defs>
      <Ellipse cx="60" cy="98" rx="38" ry="7" fill="#050B12" opacity={0.52} />
      <Ellipse cx="54" cy="96" rx="25" ry="3" fill="#FFFFFF" opacity={0.08} />
      {artwork}
    </Svg>
  );
}

export function FeatureCardBackdrop({
  topColor,
  bottomColor,
  accentColor,
}: {
  topColor: string;
  bottomColor: string;
  accentColor: string;
}) {
  const gradientId = `card${useId().replace(/[^a-zA-Z0-9]/g, '')}`;

  return (
    <Svg
      width="100%"
      height="100%"
      viewBox="0 0 400 240"
      preserveAspectRatio="none"
      style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 }}
    >
      <Defs>
        <LinearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor={topColor} />
          <Stop offset="58%" stopColor={bottomColor} />
          <Stop offset="100%" stopColor={bottomColor} />
        </LinearGradient>
      </Defs>
      <Rect width="400" height="240" fill={`url(#${gradientId})`} />
      <Circle cx="352" cy="12" r="79" fill="#FFFFFF" opacity={0.14} />
      <Path d="M296 0h104v240h-59c31-70 20-142-45-240Z" fill="#FFFFFF" opacity={0.08} />
      <Path d="M0 197q107-55 204 9t196-15v49H0Z" fill={accentColor} opacity={0.16} />
      <Path d="M247 0h20L148 240h-20Z" fill="#FFFFFF" opacity={0.09} />
      <Ellipse cx="362" cy="203" rx="70" ry="38" fill={accentColor} opacity={0.12} />
    </Svg>
  );
}

export function GearChainIllustration({ size = 58 }: { size?: number }) {
  const gradientId = `chain${useId().replace(/[^a-zA-Z0-9]/g, '')}`;

  return (
    <Svg width={size} height={size} viewBox="0 0 100 100" accessibilityLabel="Original chain accessory illustration">
      <Defs>
        <LinearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#FFFFFF" />
          <Stop offset="48%" stopColor="#BCC8D5" />
          <Stop offset="100%" stopColor="#64758A" />
        </LinearGradient>
      </Defs>
      <Ellipse cx="50" cy="91" rx="31" ry="5" fill="#060B14" opacity={0.45} />
      <Path d="M23 23q0 37 27 54 27-17 27-54" fill="none" stroke="#536173" strokeWidth="10" strokeLinecap="round" />
      <Path d="M23 22q0 37 27 54 27-17 27-54" fill="none" stroke={`url(#${gradientId})`} strokeWidth="7" strokeLinecap="round" />
      <Path d="M28 29q3 28 22 40 19-12 22-40" fill="none" stroke="#FFFFFFA8" strokeWidth="1.8" strokeLinecap="round" />
      <Path d="M50 72 62 81 50 94 38 81Z" fill={`url(#${gradientId})`} stroke="#FFFFFFC0" strokeWidth="1.5" />
      <Path d="m50 74 6 7-6 7-6-7Z" fill="#72D4E5" opacity={0.8} />
      <Path d="M21 25q-2-4 2-6m54 6q2-4-2-6" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
    </Svg>
  );
}

export function OutfitShowcase({ width = 168, height = 108 }: { width?: number; height?: number }) {
  const gradientId = `fit${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const jacketId = `${gradientId}Jacket`;
  const pantsId = `${gradientId}Pants`;

  return (
    <Svg width={width} height={height} viewBox="0 0 200 130" accessibilityLabel="Original jacket and pants outfit illustration">
      <Defs>
        <LinearGradient id={jacketId} x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#FFF4D8" />
          <Stop offset="52%" stopColor="#D7C8A8" />
          <Stop offset="100%" stopColor="#817A85" />
        </LinearGradient>
        <LinearGradient id={pantsId} x1="0%" y1="0%" x2="100%" y2="0%">
          <Stop offset="0%" stopColor="#323849" />
          <Stop offset="62%" stopColor="#151C2B" />
          <Stop offset="100%" stopColor="#090E19" />
        </LinearGradient>
      </Defs>
      <Ellipse cx="101" cy="120" rx="80" ry="6" fill="#080512" opacity={0.42} />

      <Path d="M62 19q0-10 8-10t8 10M70 18 37 39l12 6 21-18 21 18 12-6-33-21" fill="none" stroke="#E9DAB7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <Path d="m47 38-15 9 10 24 13-7-5-21Zm47 0 15 9-10 24-13-7 5-21Z" fill={`url(#${jacketId})`} stroke="#FFFFFFA8" strokeWidth="1.2" />
      <Path d="M52 34 63 29h14l11 5 7 11-7 10v42H52V55l-7-10Z" fill={`url(#${jacketId})`} stroke="#FFFFFFC0" strokeWidth="1.4" />
      <Path d="M63 30 70 40l7-10-4-4h-7Z" fill="#F7EBD1" stroke="#8D8276" strokeWidth="1" />
      <Path d="M70 40v53" stroke="#7D7180" strokeWidth="1.5" />
      <Path d="M57 53v37m27-37v37" stroke="#FFFFFFA8" strokeWidth="2" strokeLinecap="round" />
      <Path d="M52 92h37v7H52Z" fill="#2C8F72" />
      <Path d="M34 65h15l4 7H37Zm58 0h15l-4 7H92Z" fill="#2C8F72" />
      <Rect x="57" y="58" width="9" height="13" rx="2" fill="#B2A88F" opacity={0.64} stroke="#FFFFFF88" strokeWidth="1" />
      <Path d="M59 61v7m40-20 5 18" stroke="#FFFFFF95" strokeWidth="1.5" strokeLinecap="round" />

      <Path d="M125 34h43l-4 65h-17l-7-35-8 35h-17l4-65Z" fill={`url(#${pantsId})`} stroke="#FFFFFF75" strokeWidth="1.2" />
      <Path d="M145 36h23l-4 63h-17l-7-35Z" fill="#080E19" opacity={0.54} />
      <Path d="M127 42h17m4 0h16m-34 7 2 29m29-28-2 26" fill="none" stroke="#FFFFFF70" strokeWidth="1.6" strokeLinecap="round" />
      <Path d="M141 35v8m4-8v8" stroke="#E6D8AE" strokeWidth="1.3" strokeLinecap="round" />
    </Svg>
  );
}

type AvatarHairStyle = 'swept' | 'spiky' | 'curly' | 'bob' | 'long' | 'ponytail';
type AvatarTopStyle = 'hoodie' | 'jacket' | 'tee';

export function AvatarFigure({
  tone = '#DDA77D',
  shirtColor = '#8055D9',
  pantsColor = '#28364B',
  hairColor = '#29223D',
  hairStyle = 'swept',
  topStyle = 'jacket',
  width = 106,
  height = 132,
}: {
  tone?: string;
  shirtColor?: string;
  pantsColor?: string;
  hairColor?: string;
  hairStyle?: AvatarHairStyle;
  topStyle?: AvatarTopStyle;
  width?: number;
  height?: number;
}) {
  const gradientId = `avatar${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const skinId = `${gradientId}Skin`;
  const hairId = `${gradientId}Hair`;
  const shirtId = `${gradientId}Shirt`;
  const pantsId = `${gradientId}Pants`;
  const shoeId = `${gradientId}Shoes`;
  const hair = hairStyle === 'curly' ? (
    <>
      <Path d="M32 31V23q0-15 13-15h18q14 0 14 16v9q-8-11-17-7-13 7-28 5Z" fill={`url(#${hairId})`} />
      <Circle cx="39" cy="17" r="7" fill={`url(#${hairId})`} />
      <Circle cx="49" cy="12" r="8" fill={`url(#${hairId})`} />
      <Circle cx="60" cy="13" r="8" fill={`url(#${hairId})`} />
      <Circle cx="69" cy="20" r="7" fill={`url(#${hairId})`} />
      <Path d="M38 16q4-6 9-6m7-1q5-2 9 2" fill="none" stroke="#FFFFFF88" strokeWidth="2" strokeLinecap="round" />
    </>
  ) : hairStyle === 'spiky' ? (
    <>
      <Path d="M33 31v-9l7 3 2-14 8 9 6-13 6 13 10-8-2 15 7-2v13q-9-12-19-7-13 8-25 0Z" fill={`url(#${hairId})`} />
      <Path d="m43 18 1-5m9 2 3-7m8 10 5-5" fill="none" stroke="#FFFFFF8A" strokeWidth="2" strokeLinecap="round" />
    </>
  ) : hairStyle === 'bob' ? (
    <>
      <Path d="M31 32V22q0-16 17-16h13q18 0 18 18v10q-8-8-17-5-17 8-31 3Z" fill={`url(#${hairId})`} />
      <Path d="M34 25q-5 12-1 28l8 6 3-23m28-11q6 12 3 28l-7 6-4-23" fill={`url(#${hairId})`} />
      <Path d="M38 16q10-9 25-5m-27 21-1 16m35-24q5 11 2 21" fill="none" stroke="#FFFFFF88" strokeWidth="2" strokeLinecap="round" />
    </>
  ) : hairStyle === 'long' ? (
    <>
      <Path d="M31 31V21q0-16 18-16h12q18 0 18 19v11q-9-10-19-5-16 8-29 1Z" fill={`url(#${hairId})`} />
      <Path d="M33 24q-6 16-2 39l9 5 4-40m29-4q7 17 2 39l-9 5-4-41" fill={`url(#${hairId})`} />
      <Path d="M38 15q11-9 25-4m-28 20-1 23m36-28q4 12 1 24" fill="none" stroke="#FFFFFF88" strokeWidth="2" strokeLinecap="round" />
    </>
  ) : hairStyle === 'ponytail' ? (
    <>
      <Path d="M31 31V21q0-16 17-16h14q17 0 17 19v11q-9-10-19-5-15 8-29 1Z" fill={`url(#${hairId})`} />
      <Path d="M72 18q12-8 18 1 5 9-3 17l-2 12-7-2 1-13-7-4Z" fill={`url(#${hairId})`} />
      <Path d="M37 15q11-9 25-4m-28 19-1 14m36-17 7 5m8-11q5 6 1 12" fill="none" stroke="#FFFFFF88" strokeWidth="2" strokeLinecap="round" />
    </>
  ) : (
    <>
      <Path d="M33 31V21q0-13 12-13h17q14 0 14 15v11q-9-12-19-7-12 8-24 4Z" fill={`url(#${hairId})`} />
      <Path d="M39 17q10-10 25-6m-20 8q-5 6-10 8" fill="none" stroke="#FFFFFF88" strokeWidth="2.5" strokeLinecap="round" />
    </>
  );
  const topDetails = topStyle === 'jacket' ? (
    <>
      <Path d="m43 59 12 11 11-11" fill="none" stroke="#FFFFFFC0" strokeWidth="2.4" strokeLinejoin="round" />
      <Path d="M55 70v29" stroke="#F7D77A" strokeWidth="2" />
      <Circle cx="55" cy="77" r="1.5" fill="#FFFFFF" />
      <Rect x="36" y="79" width="10" height="10" rx="2" fill={shirtColor} opacity={0.55} stroke="#FFFFFF80" strokeWidth="1" />
      <Rect x="64" y="79" width="9" height="10" rx="2" fill={shirtColor} opacity={0.55} stroke="#FFFFFF80" strokeWidth="1" />
    </>
  ) : topStyle === 'hoodie' ? (
    <>
      <Path d="M43 60q1-12 12-13 11 1 13 13l-6 9H49Z" fill={`url(#${shirtId})`} stroke="#FFFFFF78" strokeWidth="1" />
      <Path d="M51 69v12m9-12v12" stroke="#F4E9D1" strokeWidth="1.6" strokeLinecap="round" />
      <Circle cx="51" cy="83" r="1.4" fill="#F4E9D1" />
      <Circle cx="60" cy="83" r="1.4" fill="#F4E9D1" />
      <Path d="M40 95h30" stroke="#FFFFFF70" strokeWidth="2" />
    </>
  ) : (
    <>
      <Rect x="63" y="68" width="10" height="13" rx="2" fill={shirtColor} opacity={0.5} stroke="#FFFFFF70" strokeWidth="1" />
      <Path d="M65 71h6m-6 3h5" stroke="#FFFFFFA0" strokeWidth="1.2" strokeLinecap="round" />
    </>
  );

  return (
    <Svg width={width} height={height} viewBox="0 0 110 140" accessibilityLabel="Original shaded block avatar illustration">
      <Defs>
        <LinearGradient id={skinId} x1="0%" y1="0%" x2="100%" y2="80%">
          <Stop offset="0%" stopColor="#FFF0D7" stopOpacity={0.9} />
          <Stop offset="38%" stopColor={tone} />
          <Stop offset="100%" stopColor="#774A35" stopOpacity={0.58} />
        </LinearGradient>
        <LinearGradient id={hairId} x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.42} />
          <Stop offset="24%" stopColor={hairColor} />
          <Stop offset="100%" stopColor="#11121B" />
        </LinearGradient>
        <LinearGradient id={shirtId} x1="0%" y1="0%" x2="100%" y2="70%">
          <Stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.38} />
          <Stop offset="28%" stopColor={shirtColor} />
          <Stop offset="76%" stopColor={shirtColor} />
          <Stop offset="100%" stopColor="#111827" stopOpacity={0.62} />
        </LinearGradient>
        <LinearGradient id={pantsId} x1="0%" y1="0%" x2="100%" y2="0%">
          <Stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.3} />
          <Stop offset="32%" stopColor={pantsColor} />
          <Stop offset="100%" stopColor="#111827" stopOpacity={0.68} />
        </LinearGradient>
        <LinearGradient id={shoeId} x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#FFFFFF" />
          <Stop offset="62%" stopColor="#D8DEEA" />
          <Stop offset="100%" stopColor="#8290A6" />
        </LinearGradient>
      </Defs>
      <Ellipse cx="55" cy="135" rx="39" ry="5" fill="#050811" opacity={0.56} />
      <Ellipse cx="53" cy="133" rx="29" ry="3" fill="#FFFFFF" opacity={0.14} />

      <Path d="M69 17 78 12v37l-9 6Z" fill="#563E35" opacity={0.78} />
      <Path d="M34 19 43 10h27l-7 9Z" fill="#FFFFFF" opacity={0.16} />
      <Rect x="34" y="17" width="35" height="38" rx="7" fill={`url(#${skinId})`} stroke="#FFFFFF85" strokeWidth="1.1" />
      <Path d="M69 19 78 13v34l-9 7Z" fill="#2B1F29" opacity={0.3} />
      {hair}
      <Path d="M39 30q-2-2-4 0v8q2 2 4 0m31-8q3-2 5 0v8q-2 2-5 0" fill={tone} stroke="#FFFFFF30" strokeWidth="0.8" />
      <Circle cx="46" cy="36" r="3" fill="#211A25" />
      <Circle cx="60" cy="36" r="3" fill="#211A25" />
      <Circle cx="45" cy="35" r="1" fill="#FFFFFF" />
      <Circle cx="59" cy="35" r="1" fill="#FFFFFF" />
      <Path d="M49 46q5 4 10 0" fill="none" stroke="#995C49" strokeWidth="2" strokeLinecap="round" />

      <Rect x="16" y="62" width="17" height="30" rx="7" fill={`url(#${shirtId})`} stroke="#FFFFFF50" strokeWidth="1" />
      <Path d="M27 64h6v25h-6Z" fill={shirtColor} opacity={0.48} />
      <Rect x="78" y="61" width="17" height="31" rx="7" fill={`url(#${shirtId})`} stroke="#FFFFFF50" strokeWidth="1" />
      <Path d="M89 63h6v26h-6Z" fill="#111827" opacity={0.45} />
      <Rect x="18" y="86" width="13" height="22" rx="6" fill={`url(#${skinId})`} />
      <Rect x="80" y="86" width="13" height="22" rx="6" fill={`url(#${skinId})`} />
      <Path d="M30 63 39 55h30l9 7v43H30Z" fill={`url(#${shirtId})`} stroke="#FFFFFF72" strokeWidth="1.1" />
      <Path d="M69 56 78 62v43l-9 1Z" fill={shirtColor} opacity={0.55} />
      <Path d="M34 68v31" stroke="#FFFFFFA0" strokeWidth="2.5" strokeLinecap="round" />
      <Path d="M39 59 53 73l8-6 8-8" fill="none" stroke="#FFFFFFA0" strokeWidth="2.2" strokeLinejoin="round" />
      {topDetails}
      <Path d="M35 101h34" stroke="#111827" strokeWidth="3" opacity={0.35} />
      <Path d="M38 105 36 130h18l3-25Zm19 0 2 25h18l-3-25Z" fill={`url(#${pantsId})`} stroke="#FFFFFF55" strokeWidth="1" />
      <Path d="M52 107h5v20h-5Zm20 0h5v20h-5Z" fill={pantsColor} opacity={0.55} />
      <Path d="M39 110v15m22-15v15" stroke="#FFFFFF80" strokeWidth="1.6" strokeLinecap="round" />
      <Path d="M35 126 29 130v6h28v-5l-5-5Zm22 0 2 10h29v-5l-8-5Z" fill={`url(#${shoeId})`} stroke="#FFFFFFC0" strokeWidth="1" />
      <Path d="M29 133h25m8 0h23" stroke="#7C879A" strokeWidth="1.8" strokeLinecap="round" />
      <Path d="M35 129h12m14 0h12" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
    </Svg>
  );
}

export function EmoteSilhouette({
  pose,
  size = 94,
}: {
  pose: string;
  size?: number;
}) {
  const poses: Record<string, string> = {
    shrug: 'M50 38v25M50 45 29 33 18 39M50 45l21-12 11 6M50 63 35 87M50 63l15 24',
    point: 'M50 38v26M50 46 32 57 20 54M50 45l17-10 16-10M50 64 36 88M50 64l17 24',
    hello: 'M50 38v27M50 46 32 58 22 45M50 45l4-21 12-8M50 65 34 88M50 65l16 23',
    dance: 'M50 38v25M50 46 30 33 21 20M50 46l19-13 10-13M50 63 36 87M50 63l18 20',
    laugh: 'M50 38v25M50 45 32 51 21 44M50 45l19 6 10-8M50 63 37 88M50 63l16 25',
    pose: 'M50 38v26M50 45 32 56 21 53M50 45l18-11 10 5M50 64 36 88M50 64l17 24',
    celebrate: 'M50 38v25M50 45 32 30 22 18M50 45l18-15 10-12M50 63 36 87M50 63l17 24',
    wave: 'M50 38v27M50 46 32 55 21 48M50 45l8-21 12-5M50 65 34 88M50 65l16 23',
  };
  const path = poses[pose] ?? poses.dance;

  return (
    <Svg width={size} height={size} viewBox="0 0 100 100" accessibilityLabel={`${pose} pose silhouette`}>
      <Circle cx="50" cy="24" r="9" fill="#FFFFFF" />
      <Path
        d={path}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
