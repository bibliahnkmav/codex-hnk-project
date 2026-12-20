import type { HnkSupabaseClient } from '@hnk/supabase-client';

export type Day001Source = 'supabase' | 'offline-bundle';

export function getDay001SourceLabel(
  live: boolean,
  source: Day001Source | null,
  canonicalVerified: boolean,
): string {
  if (!live) return 'SESSÃO NÃO AUTENTICADA';
  if (source === 'supabase' && canonicalVerified) return 'BLOCOS CANÔNICOS VERIFICADOS';
  if (source === 'offline-bundle') return 'SESSÃO AUTENTICADA · PACOTE OFFLINE';
  return 'SESSÃO AUTENTICADA · BLOCOS NÃO VERIFICADOS';
}

// Editorial display title for the canonical Jachin doctrine passage.
// The canonical body itself remains unchanged below and in the synchronized dataset.
export const DAY001_JACHIN_DOCTRINE_TITLE = 'O abismo silencioso de Kether';

export type Day001Snapshot = {
  day: 1;
  chapter: 1;
  sephira: 'Kether';
  world: 'Atziluth';
  angel: 'Vehuiah';
  level: 1;
  xp: 150;
  tracks: readonly ['TEURG-101', 'COMP-101', 'BIO-101'];
  tarot: 'O Louco';
  rune: 'Fehu';
  iching: 'Hexagrama 1 — O Criativo';
  experienceTitle: 'O Salto Cósmico';
  sourceSha: string;
  sourceCommitSha: string;
  source: Day001Source;
  jachinDoctrine: string;
  jachinKavanah: string;
  jachinOrdalia: string;
  boazDoctrine: string;
  boazKavanah: string;
  boazOrdalia: string;
  middleDoctrine: string;
  middleKavanah: string;
  middleOrdalia: string;
};

const OFFLINE_DAY_001: Day001Snapshot = {
  day: 1,
  chapter: 1,
  sephira: 'Kether',
  world: 'Atziluth',
  angel: 'Vehuiah',
  level: 1,
  xp: 150,
  tracks: ['TEURG-101', 'COMP-101', 'BIO-101'],
  tarot: 'O Louco',
  rune: 'Fehu',
  iching: 'Hexagrama 1 — O Criativo',
  experienceTitle: 'O Salto Cósmico',
  sourceSha: '6d307a90f1cba1d59d8a3ea092dfe0c8a87ed366',
  sourceCommitSha: '80a100886e9777d9f01eb4f3397f930084b5085e',
  source: 'offline-bundle',
  jachinDoctrine:
    'No primeiro dia da sua travessia, você depara-se com o abismo silencioso de Kether, a Coroa inacessível onde a existência repousa antes de qualquer forma. Aqui não há pensamentos, conceitos ou imagens; existe apenas a pulsação pura da Vida Zoe, o sopro divino incriado que sustenta a realidade inteira. O Louco ergue o seu bastão à beira do precipício, convidando-o a dar o salto de fé em direção ao absoluto esvaziamento da mente lógica. Para que a luz perpétua possa preencher o seu templo, a sua Psuche deve render-se de forma voluntária ao silêncio. Esqueça tudo o que aprendeu; apague as definições mundanas e as amarras intelectuais que limitam a sua percepção espiritual. Hoje, sintonizamos o símbolo mestre Dai Koo Myo, abrindo todos os canais sutis para receber a torrente ilimitada do Espírito Santo na terra sagrada.',
  jachinKavanah:
    'Sente-se em postura ereta, respirando de forma profunda e pausada. Feche os olhos e visualize o símbolo Dai Koo Myo brilhando em ouro incandescente no topo da sua cabeça. Sinta a luz fluir para baixo, inundando o seu cérebro e silenciando o fluxo de palavras. Mantenha o foco fixo nesse ponto de luz por dez minutos, permitindo que a sua consciência se expanda até fundir-se com o vazio primordial divino e eterno.',
  jachinOrdalia:
    'Abra o aplicativo HNK, escaneie o código do dia e ative o som solfeggio de 528Hz para selar a sua sintonia espiritual no banco de dados.',
  boazDoctrine:
    'A descida da força exige um vaso purificado e estruturado sob as leis do Rigor. No pilar de Boaz, compreendemos que a mente racional é o guardião cioso que impede o livre fluxo da verdade interior. O Fator Crítico ergue barreiras lógicas para proteger o ego decaído, mantendo-o preso aos condicionamentos mundanos da carne. Para desarmar essa fortaleza sem gerar conflito biológico, aplicamos o método de auto-hipnose de Dave Elman, provocando a fadiga pálpebral e o relaxamento muscular profundo. Esta restrição voluntária desliga a tagarelice da Psuche e prepara o terreno biológico para o descanso onírico consciente. O silêncio físico é o selo que protege a sua bioenergia das larvas e dispersões do cotidiano. Guarde a sua mente com severidade, eliminando todas as distrações, dúvidas, medos e ruídos desnecessários que tentarem invadir o seu próprio templo sagrado.',
  boazKavanah:
    'Deite-se confortavelmente em um quarto totalmente escuro e silencioso. Force o relaxamento completo dos músculos ao redor dos seus olhos, certificando-se de que é impossível abrir as pálpebras de forma voluntária. Transfira essa sensação de paralisia muscular para o resto do corpo, descendo em transe profundo por cinco minutos. Ao final, determine mentalmente que todos os seus sonhos desta noite serão recordados com nitidez absoluta no seu próprio diário de bordo pessoal.',
  boazOrdalia:
    'Escreva agora no seu diário de bordo digital as três principais distrações do seu ambiente físico que você irá banir e afastar a partir de hoje.',
  middleDoctrine:
    'No pilar central de Tiphereth, os extremos se encontram para selar a aliança eterna entre a força e a forma. A energia do Arcano do Louco fertiliza a terra árida com a riqueza espiritual de Fehu, o fogo do Hexagrama 1 que inicia o ciclo da criação cósmica. Para fundir a expansão de Jachin com o rigor de Boaz, recorremos à glossolália espiritual como um atalho neurológico de alta performance. Ao emitir sons desprovidos de sentido lógico, você desliga o hemisfério esquerdo e permite que a Vida Zoe jorre sem filtros intelectuais sobre o seu sistema nervoso. O equilíbrio reside na união da disciplina corporal com a liberdade do espírito. O Mestre e o discípulo se tornam um só no centro geométrico do seu próprio templo de oração e do poder supremo da sua consciência divina ativa.',
  middleKavanah:
    'Respire ritmadamente em quatro tempos. Em estado de transe leve, comece a vocalizar sons rápidos, rítmicos e sem lógica racional por três minutos contínuos. Não tente controlar a pronúncia; deixe que a sua laringe vibre livremente, expressando a energia sutil do seu subconsciente. Sinta o calor bioenergético subir pela sua coluna vertebral, acendendo um sol dourado e brilhante no centro geométrico do seu próprio peito no plano sutil totalmente divino e maravilhoso.',
  middleOrdalia:
    'Registre, se desejar, sua prática vocal no cofre criptografado do HNK; a gravação é opcional, e a conclusão do Dia não depende dela nem de intensidade.',
};

type SupabaseDayRow = {
  day?: unknown;
  chapter?: unknown;
  sephira?: unknown;
  world?: unknown;
  angel?: unknown;
  level?: unknown;
  xp?: unknown;
  tracks?: unknown;
  source_sha?: unknown;
  status?: unknown;
  content?: unknown;
};

function extractBlock(markdown: string, blockId: string): string | null {
  const start = `<!-- HNK:COUNT START ${blockId}`;
  const startIndex = markdown.indexOf(start);
  if (startIndex < 0) return null;
  const startEnd = markdown.indexOf('-->', startIndex);
  if (startEnd < 0) return null;
  const endIndex = markdown.indexOf('<!-- HNK:COUNT END -->', startEnd);
  if (endIndex < 0) return null;
  return markdown.slice(startEnd + 3, endIndex).trim();
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

function fromSupabaseRow(row: SupabaseDayRow): Day001Snapshot | null {
  if (
    row.status !== 'canon' ||
    row.source_sha !== '6d307a90f1cba1d59d8a3ea092dfe0c8a87ed366' ||
    row.day !== 1 ||
    row.chapter !== 1 ||
    row.sephira !== 'Kether' ||
    row.world !== 'Atziluth' ||
    row.angel !== 'Vehuiah' ||
    row.level !== 1 ||
    row.xp !== 150 ||
    !isStringArray(row.tracks) ||
    typeof row.source_sha !== 'string' ||
    typeof row.content !== 'object' ||
    row.content === null
  ) {
    return null;
  }

  const content = row.content as Record<string, unknown>;
  const rawMarkdown = content.raw_markdown;
  const sourceCommitSha = content.source_commit_sha;
  if (typeof rawMarkdown !== 'string' || typeof sourceCommitSha !== 'string') return null;

  const jachinDoctrine = extractBlock(rawMarkdown, 'jachin-doctrine');
  const jachinKavanah = extractBlock(rawMarkdown, 'jachin-kavanah');
  const jachinOrdalia = extractBlock(rawMarkdown, 'jachin-ordalia');
  const boazDoctrine = extractBlock(rawMarkdown, 'boaz-doctrine');
  const boazKavanah = extractBlock(rawMarkdown, 'boaz-kavanah');
  const boazOrdalia = extractBlock(rawMarkdown, 'boaz-ordalia');
  const middleDoctrine = extractBlock(rawMarkdown, 'middle-doctrine');
  const middleKavanah = extractBlock(rawMarkdown, 'middle-kavanah');
  const middleOrdalia = extractBlock(rawMarkdown, 'middle-ordalia');

  // The server row's source_sha is only a claim. Verify every displayed block
  // against the versioned offline bundle, which is the trusted local manifest.
  // extractBlock() trims the marker-delimited payload; comparison is exact after
  // that normalization, independent of CRLF/LF line endings around the blocks.
  const receivedBlocks = [
    jachinDoctrine, jachinKavanah, jachinOrdalia,
    boazDoctrine, boazKavanah, boazOrdalia,
    middleDoctrine, middleKavanah, middleOrdalia,
  ];
  const trustedBlocks = [
    OFFLINE_DAY_001.jachinDoctrine, OFFLINE_DAY_001.jachinKavanah, OFFLINE_DAY_001.jachinOrdalia,
    OFFLINE_DAY_001.boazDoctrine, OFFLINE_DAY_001.boazKavanah, OFFLINE_DAY_001.boazOrdalia,
    OFFLINE_DAY_001.middleDoctrine, OFFLINE_DAY_001.middleKavanah, OFFLINE_DAY_001.middleOrdalia,
  ];
  if (receivedBlocks.some((block, index) => block === null || block !== trustedBlocks[index])) return null;

  return {
    ...OFFLINE_DAY_001,
    source: 'supabase',
    sourceSha: row.source_sha,
    sourceCommitSha,
    jachinDoctrine,
    jachinKavanah,
    jachinOrdalia,
    boazDoctrine,
    boazKavanah,
    boazOrdalia,
    middleDoctrine,
    middleKavanah,
    middleOrdalia,
  };
}

export async function loadDay001Snapshot(client?: HnkSupabaseClient | null): Promise<Day001Snapshot> {
  if (!client) return OFFLINE_DAY_001;

  try {
    const { data, error } = await client
      .from('codex_days')
      .select('day,chapter,sephira,world,angel,level,xp,tracks,source_sha,status,content')
      .eq('day', 1)
      .maybeSingle();

    if (error || !data) return OFFLINE_DAY_001;
    return fromSupabaseRow(data as SupabaseDayRow) ?? OFFLINE_DAY_001;
  } catch {
    return OFFLINE_DAY_001;
  }
}
