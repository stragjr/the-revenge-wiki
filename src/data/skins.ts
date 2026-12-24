// Member skins. See CONTRIBUTING.md → "Minecraft skins".

export interface MemberSkin {
  /** Path under static/ (for example "img/skins/iampeakmc.png"). Empty shows the placeholder. */
  skinUrl: string;
  /** "default" = 4px arms, "slim" = 3px arms. Leave out to detect it from the texture. */
  model?: 'default' | 'slim';
}

export const memberSkins: Record<string, MemberSkin> = {
  iampeakmc: {skinUrl: 'img/skins/iampeakmc.png', model: 'slim'},
  Kujo_Alisa: {skinUrl: 'img/skins/kujo-alisa.png', model: 'slim'},
  wangatang_: {skinUrl: 'img/skins/wangatang.png', model: 'default'},
};
