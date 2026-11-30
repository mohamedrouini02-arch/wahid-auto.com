// Labels for the car details the app records (specs, features, body condition).
// Same keys and words as the app (wahid-auto/web/lib/carSpecs.ts), so a car reads the same everywhere.

export type CarSpecs = { engine?: string | null; fuel?: string | null; gearbox?: string | null; version?: string | null }
export type CarCondition = { paint?: string[] | null; replaced?: string[] | null; accident?: 'none' | 'minor' | 'major' | '' | null }

export const FUELS = [
    { key: 'essence', fr: 'ESSENCE', ar: 'بنزين' },
    { key: 'diesel', fr: 'DIESEL', ar: 'مازوت' },
    { key: 'hybride', fr: 'HYBRIDE', ar: 'هيبريد' },
    { key: 'electrique', fr: 'ÉLECTRIQUE', ar: 'كهربائية' },
    { key: 'gpl', fr: 'GPL', ar: 'سيرغاز' },
] as const

export const GEARBOXES = [
    { key: 'auto', fr: 'BOÎTE AUTOMATIQUE', ar: 'أوتوماتيك' },
    { key: 'manuelle', fr: 'BOÎTE MANUELLE', ar: 'يدوية' },
] as const

export const FEATURES = [
    { key: 'volant_multi', fr: 'VOLANT MULTIFONCTION', ar: 'مقود متعدد الوظائف' },
    { key: 'camera', fr: 'CAMÉRA DE RECUL', ar: 'كاميرا خلفية' },
    { key: 'radars', fr: 'RADARS DE STATIONNEMENT', ar: 'رادارات الركن' },
    { key: 'ecran', fr: 'ÉCRAN TACTILE', ar: 'شاشة لمس' },
    { key: 'carplay', fr: 'CARPLAY / ANDROID AUTO', ar: 'كاربلاي' },
    { key: 'gps', fr: 'GPS', ar: 'جي بي إس' },
    { key: 'cockpit', fr: 'COCKPIT DIGITAL', ar: 'عدادات رقمية' },
    { key: 'clim_auto', fr: 'CLIMATISATION AUTO', ar: 'مكيف أوتوماتيك' },
    { key: 'keyless', fr: 'DÉMARRAGE SANS CLÉ', ar: 'تشغيل بدون مفتاح' },
    { key: 'regulateur', fr: 'RÉGULATEUR DE VITESSE', ar: 'مثبت السرعة' },
    { key: 'regulateur_adaptatif', fr: 'RÉGULATEUR ADAPTATIF', ar: 'مثبت سرعة ذكي' },
    { key: 'maintien_voie', fr: 'MAINTIEN DE VOIE', ar: 'نظام البقاء في المسار' },
    { key: 'angles_morts', fr: 'DÉTECTION ANGLES MORTS', ar: 'كشف النقطة العمياء' },
    { key: 'sieges_cuir', fr: 'SIÈGES EN CUIR', ar: 'كراسي جلد' },
    { key: 'sieges_chauffants', fr: 'SIÈGES CHAUFFANTS', ar: 'كراسي مدفأة' },
    { key: 'sieges_ventiles', fr: 'SIÈGES VENTILÉS', ar: 'كراسي مبردة' },
    { key: 'sieges_electriques', fr: 'SIÈGES ÉLECTRIQUES', ar: 'كراسي كهربائية' },
    { key: 'volant_chauffant', fr: 'VOLANT CHAUFFANT', ar: 'مقود مدفأ' },
    { key: 'toit_ouvrant', fr: 'TOIT OUVRANT', ar: 'سقف متحرك' },
    { key: 'toit_pano', fr: 'TOIT PANORAMIQUE', ar: 'سقف بانوراما' },
    { key: 'wireless', fr: 'CHARGEUR WIRELESS', ar: 'شاحن لاسلكي' },
    { key: 'palettes', fr: 'PALETTES AU VOLANT', ar: 'مبدلات خلف المقود' },
    { key: 'phares_led', fr: 'PHARES LED', ar: 'أضواء LED' },
    { key: 'jantes', fr: 'JANTES EN ALLIAGE', ar: 'جنط ألمنيوم' },
    { key: 'retros_rabattables', fr: 'RÉTROS RABATTABLES', ar: 'مرايا قابلة للطي' },
    { key: 'coffre_electrique', fr: 'COFFRE ÉLECTRIQUE', ar: 'صندوق كهربائي' },
] as const

// Body panels, used for both paint and replaced parts.
export const PANELS = [
    { key: 'capot', fr: 'Capot', ar: 'الكابو' },
    { key: 'toit', fr: 'Toit', ar: 'السقف' },
    { key: 'coffre', fr: 'Coffre', ar: 'المالبقاج' },
    { key: 'pc_av', fr: 'Pare-choc avant', ar: 'البارشوك القدامي' },
    { key: 'pc_ar', fr: 'Pare-choc arrière', ar: 'البارشوك اللوراني' },
    { key: 'aile_avg', fr: 'Aile avant gauche', ar: 'الجناح القدامي اليسار' },
    { key: 'aile_avd', fr: 'Aile avant droite', ar: 'الجناح القدامي اليمين' },
    { key: 'aile_arg', fr: 'Aile arrière gauche', ar: 'الجناح اللوراني اليسار' },
    { key: 'aile_ard', fr: 'Aile arrière droite', ar: 'الجناح اللوراني اليمين' },
    { key: 'porte_avg', fr: 'Porte avant gauche', ar: 'الباب القدامي اليسار' },
    { key: 'porte_avd', fr: 'Porte avant droite', ar: 'الباب القدامي اليمين' },
    { key: 'porte_arg', fr: 'Porte arrière gauche', ar: 'الباب اللوراني اليسار' },
    { key: 'porte_ard', fr: 'Porte arrière droite', ar: 'الباب اللوراني اليمين' },
] as const

export const ACCIDENTS = [
    { key: 'none', fr: 'Aucun accident', ar: 'بلا حادث' },
    { key: 'minor', fr: 'Petit accident', ar: 'حادث خفيف' },
    { key: 'major', fr: 'Accident', ar: 'حادث' },
] as const

type Lang = 'ar' | 'fr'
type Item = { key: string; fr: string; ar: string }
const pick = (list: readonly Item[], key: string | null | undefined, lang: Lang) => {
    if (!key) return null
    const hit = list.find(i => i.key === key)
    return hit ? hit[lang] : key
}

export const fuelLabel = (key: string | null | undefined, lang: Lang) => pick(FUELS, key, lang)
export const gearboxLabel = (key: string | null | undefined, lang: Lang) => pick(GEARBOXES, key, lang)
export const panelLabel = (key: string, lang: Lang) => pick(PANELS, key, lang) ?? key

// French feature names are upper-case in the app (video labels); the site shows them in sentence case.
const KEEP = { gps: 'GPS', led: 'LED', carplay: 'CarPlay', android: 'Android' } as Record<string, string>
export const featureLabel = (key: string, lang: Lang) => {
    const label = pick(FEATURES, key, lang) ?? key
    if (lang === 'ar') return label
    const words = label.toLowerCase().split(' ').map(w => KEEP[w] ?? w)
    words[0] = words[0].charAt(0).toUpperCase() + words[0].slice(1)
    return words.join(' ')
}

/** null when the team has not filled the condition in yet. */
export const isClean = (c: CarCondition | null | undefined): boolean | null => {
    if (!c || !c.accident) return null
    return (c.paint ?? []).length === 0 && (c.replaced ?? []).length === 0 && c.accident === 'none'
}
