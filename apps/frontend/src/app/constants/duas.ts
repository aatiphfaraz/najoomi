/**
 * Duas shown under /resources/duas.
 *
 * GENERATED CONTENT: the Arabic text of every dua was copied by script from its source, not typed:
 * Quran verses from the quran.com API (Uthmani text) and hadith from a published hadith dataset,
 * matched by collection and number. Transliterations, meanings and guidance were written for this site
 * and should be read by a qualified reviewer before any wording is changed.
 */

import { duasBatch2 } from "./duasBatch2";

export interface DuaText {
  /** Arabic text. A line break separates verses. */
  arabic: string;
  transliteration: string;
  /** Meaning in English. */
  translation: string;
  /** Meaning in Roman Urdu / Hinglish. */
  hinglish: string;
  /** Short citation, for example "Quran 28:24" or "Sahih al-Bukhari 6369". */
  source: string;
  sourceNote?: string;
}

export interface Dua {
  id: string;
  /** Short label for tiles and menus. */
  need: string;
  title: string;
  hinglishTitle: string;
  /** Meta description, 120 to 165 characters. */
  description: string;
  keywords: string;
  /** Direct answer shown at the top of the page and used by answer engines. */
  answer: string;
  primary: DuaText;
  more: (DuaText & { heading: string })[];
  when: string[];
  how: string[];
  note: string;
  service: { href: string; label: string };
  faqs: { question: string; answer: string }[];
  date: string;
}

const duasBatch1: Dua[] = [
  {
    "id": "dua-for-anxiety-and-stress",
    "need": "Anxiety & stress",
    "title": "Dua for Anxiety, Stress and Sadness",
    "hinglishTitle": "Pareshani aur ghabrahat ki dua",
    "description": "The dua the Prophet (peace be upon him) used to say for worry and grief, with Arabic, Roman transliteration, meaning in English and Hinglish, and when to read it.",
    "keywords": "dua for anxiety, dua for anxiety and stress, dua for anxiety and depression, pareshani ki dua, ghabrahat ki dua, dua for peace of mind, dua for worry",
    "answer": "For anxiety and sadness, read the dua the Prophet (peace be upon him) used to say often: \"Allahumma inni a'udhu bika minal-hammi wal-hazan\". It asks Allah for refuge from worry about what is coming and grief over what has passed. It is recorded in Sahih al-Bukhari.",
    "primary": {
      "arabic": "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْجُبْنِ وَالْبُخْلِ، وَضَلَعِ الدَّيْنِ، وَغَلَبَةِ الرِّجَالِ",
      "transliteration": "Allahumma inni a'udhu bika minal-hammi wal-hazan, wal-'ajzi wal-kasal, wal-jubni wal-bukhl, wa dala'id-dayn, wa ghalabatir-rijal.",
      "translation": "O Allah, I seek refuge in You from worry and grief, from helplessness and laziness, from cowardice and miserliness, from the burden of debt and from being overpowered by people.",
      "hinglish": "Aye Allah, main Teri panaah maangta hoon fikr aur gham se, bebasi aur susti se, buzdili aur kanjoosi se, qarz ke bojh se aur logon ke ghalbe se.",
      "source": "Sahih al-Bukhari 6369",
      "sourceNote": "Narrated by Anas ibn Malik (may Allah be pleased with him): the Prophet (peace be upon him) used to say this."
    },
    "more": [],
    "when": [
      "Whenever worry or sadness comes over you, at any time of day.",
      "In the morning and evening, as part of your daily adhkar.",
      "After salah, and in sujood in your own words as well."
    ],
    "how": [
      "Read it slowly, knowing what each part asks for: hamm is worry about the future, hazan is grief over the past.",
      "Name your own worry to Allah afterwards in whatever language you speak.",
      "Pair it with what the Quran says calms the heart: the remembrance of Allah (Quran 13:28)."
    ],
    "note": "Dua is not a replacement for help. If low mood, fear or sleeplessness lasts for weeks or stops you from living your day, speak to a doctor or a counselor. Seeking treatment is part of taking the means.",
    "service": {
      "href": "/services/islamic-counseling",
      "label": "Talk to an Islamic counselor"
    },
    "faqs": [
      {
        "question": "Which dua should I read for anxiety?",
        "answer": "Read \"Allahumma inni a'udhu bika minal-hammi wal-hazan...\" from Sahih al-Bukhari 6369. The Prophet (peace be upon him) used to say it, asking refuge from worry, grief, helplessness, laziness and debt."
      },
      {
        "question": "Is feeling anxious a sign of weak iman?",
        "answer": "No. Worry and grief are human, and the Prophet (peace be upon him) himself taught a dua for them. Turning to Allah with that feeling is an act of faith."
      },
      {
        "question": "How many times should I read this dua?",
        "answer": "No fixed number is reported. Read it when the feeling comes and make it part of your morning and evening remembrance."
      }
    ],
    "date": "2026-12-26"
  },
  {
    "id": "dua-for-nazar-evil-eye",
    "need": "Nazar (evil eye)",
    "title": "Dua for Nazar: Protection from the Evil Eye",
    "hinglishTitle": "Nazar ki dua",
    "description": "Nazar ki dua from Sahih al-Bukhari, with Arabic, Roman transliteration and meaning in English and Hinglish. How to read it for yourself and for a child.",
    "keywords": "nazar ki dua, dua for nazar, dua for evil eye, nazar ki dua for baby, nazar utarne ki dua, dua for protection from evil eye, buri nazar ki dua",
    "answer": "For protection from nazar, read \"A'udhu bi kalimatillahit-tammati min kulli shaytanin wa hammah, wa min kulli 'aynin lammah\". The Prophet (peace be upon him) used these words to seek Allah's protection for his grandsons al-Hasan and al-Husayn. It is recorded in Sahih al-Bukhari.",
    "primary": {
      "arabic": "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّةِ مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لاَمَّةٍ",
      "transliteration": "A'udhu bi kalimatillahit-tammati min kulli shaytanin wa hammah, wa min kulli 'aynin lammah.",
      "translation": "I seek refuge in the perfect words of Allah from every devil and every harmful creature, and from every envious eye.",
      "hinglish": "Main Allah ke mukammal kalimaat ki panaah maangta hoon har shaitan aur har zehreele jaanwar se, aur har buri nazar se.",
      "source": "Sahih al-Bukhari 3371",
      "sourceNote": "Narrated by Ibn 'Abbas (may Allah be pleased with them). The Prophet (peace be upon him) said that Ibrahim (peace be upon him) used to seek refuge with these words for Isma'il and Ishaq."
    },
    "more": [],
    "when": [
      "In the morning and evening, for yourself and your children.",
      "Before a child goes out, or when people praise the child.",
      "When you feel uneasy after being admired or envied."
    ],
    "how": [
      "For a child, place your hand on them or hold them close and read it over them.",
      "Add Surah al-Falaq and Surah an-Nas, the two surahs of seeking refuge.",
      "When you admire something, say \"MashaAllah\" and ask Allah to bless it, so your own eye does not harm it."
    ],
    "note": "Tiredness, crying or illness in a child has ordinary causes far more often than nazar. See a doctor for symptoms. Avoid black threads, amulets and \"nazar battu\"; protection is asked from Allah alone.",
    "service": {
      "href": "/services/ruqyah-and-spiritual-cleansing",
      "label": "Ask about Ruqyah"
    },
    "faqs": [
      {
        "question": "Nazar ki dua kya hai?",
        "answer": "Nazar se hifazat ke liye \"A'udhu bi kalimatillahit-tammati min kulli shaytanin wa hammah, wa min kulli 'aynin lammah\" padhi jaati hai. Yeh Sahih al-Bukhari 3371 mein hai."
      },
      {
        "question": "Which dua do I read for a baby's nazar?",
        "answer": "Read the same dua over the baby, along with Surah al-Falaq and Surah an-Nas. The Prophet (peace be upon him) used these words for his own grandsons."
      },
      {
        "question": "Is the evil eye real in Islam?",
        "answer": "Yes, it is affirmed in authentic hadith. The response taught is to seek refuge in Allah, not to use charms or rituals."
      }
    ],
    "date": "2026-12-26"
  },
  {
    "id": "dua-for-shifa-and-health",
    "need": "Shifa & health",
    "title": "Dua for Shifa: Healing for a Sick Person",
    "hinglishTitle": "Bimari se shifa ki dua",
    "description": "The dua for shifa the Prophet (peace be upon him) read over the sick, with Arabic, Roman transliteration and meaning in English and Hinglish, plus how to read it.",
    "keywords": "dua for shifa, bimari ki dua, dua for sick person, dua for health, dua for healing, dua for pain, shifa ki dua, bimar ke liye dua",
    "answer": "For a sick person, read \"Allahumma Rabban-nas, adhhibil-ba's, ishfihi wa Antash-Shafi\". The Prophet (peace be upon him) would pass his right hand over the place of pain and say these words. It is recorded in Sahih al-Bukhari.",
    "primary": {
      "arabic": "اللَّهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَاسَ، اشْفِهِ وَأَنْتَ الشَّافِي، لاَ شِفَاءَ إِلاَّ شِفَاؤُكَ، شِفَاءً لاَ يُغَادِرُ سَقَمًا",
      "transliteration": "Allahumma Rabban-nas, adhhibil-ba's, ishfihi wa Antash-Shafi, la shifa'a illa shifa'uk, shifa'an la yughadiru saqama.",
      "translation": "O Allah, Lord of mankind, remove the hardship and heal him. You are the Healer. There is no healing except Your healing, a healing that leaves no illness behind.",
      "hinglish": "Aye Allah, logon ke Rab, takleef door farma aur ise shifa ata farma. Tu hi shifa dene wala hai. Teri shifa ke siwa koi shifa nahin, aisi shifa jo koi bimari baaqi na chhode.",
      "source": "Sahih al-Bukhari 5743",
      "sourceNote": "Narrated by 'Aishah (may Allah be pleased with her). \"Ishfihi\" means \"heal him\"; say \"ishfiha\" for a woman and \"ishfini\" for yourself."
    },
    "more": [
      {
        "heading": "A verse to remember",
        "arabic": "وَإِذَا مَرِضْتُ فَهُوَ يَشْفِينِ",
        "transliteration": "Wa idha maridtu fahuwa yashfin.",
        "translation": "And when I am ill, it is He who cures me.",
        "hinglish": "Aur jab main bimar hota hoon to wahi mujhe shifa deta hai.",
        "source": "Quran 26:80",
        "sourceNote": "The words of Ibrahim (peace be upon him) describing his Lord."
      }
    ],
    "when": [
      "When you visit someone who is unwell.",
      "When you are in pain yourself, placing your hand where it hurts.",
      "Daily during a long illness, for yourself or a family member."
    ],
    "how": [
      "Place your right hand gently on the person or the place of pain, as the Prophet (peace be upon him) did.",
      "Read it with the belief that the cure comes from Allah, through the treatment He has made a means.",
      "Keep up the treatment your doctor has given alongside the dua."
    ],
    "note": "This dua is said alongside medical care, never instead of it. Do not delay seeing a doctor or stop a prescribed treatment.",
    "service": {
      "href": "/services/tibb-e-nabwi",
      "label": "Explore Prophetic Healing"
    },
    "faqs": [
      {
        "question": "Which dua should I read for shifa?",
        "answer": "Read \"Allahumma Rabban-nas, adhhibil-ba's, ishfihi wa Antash-Shafi, la shifa'a illa shifa'uk, shifa'an la yughadiru saqama\" from Sahih al-Bukhari 5743."
      },
      {
        "question": "Bimar ke liye kaun si dua padhein?",
        "answer": "Mareez par seedha haath rakh kar \"Allahumma Rabban-nas, adhhibil-ba's...\" padhein. Apne liye padhni ho to \"ishfini\" kahein."
      },
      {
        "question": "Can I read this dua for myself?",
        "answer": "Yes. Change \"ishfihi\" (heal him) to \"ishfini\" (heal me) and place your hand where you feel the pain."
      }
    ],
    "date": "2026-12-26"
  },
  {
    "id": "dua-for-rizq-and-job",
    "need": "Rizq & job",
    "title": "Dua for Rizq, Job and Halal Income",
    "hinglishTitle": "Rizq aur naukri ki dua",
    "description": "Rizq ki dua from the Quran (28:24) and the morning dua for halal provision, with Arabic, Roman transliteration and meaning in English and Hinglish.",
    "keywords": "rizq ki dua, dua for rizq, dua for job, dua for halal rizq, dua for rizq and job, rizq ki dua in quran, dua for money, naukri ki dua",
    "answer": "For rizq and work, read the dua of Musa (peace be upon him) from the Quran: \"Rabbi inni lima anzalta ilayya min khayrin faqir\" (28:24). He said it when he had no home, no work and no family nearby, and Allah opened all three for him soon after.",
    "primary": {
      "arabic": "رَبِّ إِنِّى لِمَآ أَنزَلْتَ إِلَىَّ مِنْ خَيْرٍ فَقِيرٌ",
      "transliteration": "Rabbi inni lima anzalta ilayya min khayrin faqir.",
      "translation": "My Lord, I am in need of whatever good You send down to me.",
      "hinglish": "Aye mere Rab, Tu jo bhi bhalai meri taraf utaare, main uska mohtaaj hoon.",
      "source": "Quran 28:24",
      "sourceNote": "The dua of Musa (peace be upon him) in Madyan, Surah al-Qasas."
    },
    "more": [
      {
        "heading": "After Fajr: for good provision",
        "arabic": "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلاً مُتَقَبَّلاً",
        "transliteration": "Allahumma inni as'aluka 'ilman nafi'an, wa rizqan tayyiban, wa 'amalan mutaqabbala.",
        "translation": "O Allah, I ask You for beneficial knowledge, good provision and deeds that are accepted.",
        "hinglish": "Aye Allah, main Tujhse nafa dene wala ilm, paak rizq aur maqbool amal maangta hoon.",
        "source": "Sunan Ibn Majah 925",
        "sourceNote": "Narrated by Umm Salamah (may Allah be pleased with her): the Prophet (peace be upon him) said this after the morning prayer."
      }
    ],
    "when": [
      "After Fajr, before you start your working day.",
      "Before a job interview, a business decision or sending an application.",
      "When income is tight and you feel the strain."
    ],
    "how": [
      "Ask, then act: apply, learn the skill, show up. Musa (peace be upon him) made this dua straight after helping others with his own hands.",
      "Ask for rizq that is halal and has barakah, not only for more of it.",
      "Stay away from income you know is haram, and give a little in charity even when you have little."
    ],
    "note": "No dua carries a promise of a particular job or amount. Rizq is written by Allah; the dua and the effort are both yours to bring.",
    "service": {
      "href": "/services/personalised-dua-and-quranic-healing",
      "label": "Ask for a personal dua"
    },
    "faqs": [
      {
        "question": "Rizq ki dua kya hai?",
        "answer": "Quran mein Musa (alaihis salam) ki dua hai: \"Rabbi inni lima anzalta ilayya min khayrin faqir\" (28:24). Fajr ke baad \"Allahumma inni as'aluka 'ilman nafi'an wa rizqan tayyiban\" bhi padhi jaati hai."
      },
      {
        "question": "Which dua is best for getting a job?",
        "answer": "The dua of Musa in Quran 28:24 is the one most often read for work and provision. Read it with sincere effort in your search."
      },
      {
        "question": "When should I read the dua for rizq?",
        "answer": "Any time, and especially after Fajr. The Prophet (peace be upon him) asked for good provision after the morning prayer (Sunan Ibn Majah 925)."
      }
    ],
    "date": "2026-12-26"
  },
  {
    "id": "dua-for-marriage-and-good-spouse",
    "need": "Marriage",
    "title": "Dua for Marriage and a Righteous Spouse",
    "hinglishTitle": "Shadi aur nek rishte ki dua",
    "description": "Shadi ke liye dua from the Quran (25:74 and 28:24), with Arabic, Roman transliteration and meaning in English and Hinglish, and how to ask for a good spouse.",
    "keywords": "dua for marriage, shadi ke liye dua, dua for good spouse, dua for righteous spouse, shadi ki dua in quran, rishte ki dua, dua for nikah",
    "answer": "For marriage and a good spouse, read the Quranic dua \"Rabbana hab lana min azwajina wa dhurriyyatina qurrata a'yun\" (25:74). It asks Allah for a spouse and children who bring comfort to the eyes. Many also read the dua of Musa (28:24), after which Allah provided him with a home and marriage.",
    "primary": {
      "arabic": "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَٰجِنَا وَذُرِّيَّـٰتِنَا قُرَّةَ أَعْيُنٍ وَٱجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا",
      "transliteration": "Rabbana hab lana min azwajina wa dhurriyyatina qurrata a'yunin waj'alna lil-muttaqina imama.",
      "translation": "Our Lord, grant us spouses and children who are a comfort to our eyes, and make us an example for the righteous.",
      "hinglish": "Aye hamare Rab, hamein aise jeevan-saathi aur aulaad ata farma jo aankhon ki thandak hon, aur hamein parhezgaaron ka peshwa bana.",
      "source": "Quran 25:74",
      "sourceNote": "A dua of the servants of the Most Merciful, Surah al-Furqan."
    },
    "more": [
      {
        "heading": "The dua of Musa (peace be upon him)",
        "arabic": "رَبِّ إِنِّى لِمَآ أَنزَلْتَ إِلَىَّ مِنْ خَيْرٍ فَقِيرٌ",
        "transliteration": "Rabbi inni lima anzalta ilayya min khayrin faqir.",
        "translation": "My Lord, I am in need of whatever good You send down to me.",
        "hinglish": "Aye mere Rab, Tu jo bhi bhalai meri taraf utaare, main uska mohtaaj hoon.",
        "source": "Quran 28:24",
        "sourceNote": "After this dua, Musa was offered work and marriage (Quran 28:25-27)."
      }
    ],
    "when": [
      "After salah and in the last part of the night.",
      "While you are looking for a rishta, and before meeting a family.",
      "After marriage as well, for peace between you and for your children."
    ],
    "how": [
      "Ask for deen and good character in a spouse first, then for what you like.",
      "Involve your family, look in the right places and pray Istikhara before deciding.",
      "Keep making the dua without setting a deadline for the answer."
    ],
    "note": "Avoid any \"wazifa\" that claims to make a particular person love you or come back. Dua asks Allah for what is good; it is not a way to control someone else.",
    "service": {
      "href": "/services/marriage-and-relationship-guidance",
      "label": "Get marriage guidance"
    },
    "faqs": [
      {
        "question": "Shadi ke liye kaun si dua padhein?",
        "answer": "Quran ki dua \"Rabbana hab lana min azwajina wa dhurriyyatina qurrata a'yun\" (25:74) padhein, aur Musa (alaihis salam) ki dua \"Rabbi inni lima anzalta ilayya min khayrin faqir\" (28:24)."
      },
      {
        "question": "Is there a dua for a delayed marriage?",
        "answer": "There is no dua named for delay, but both duas above are read for it. Keep asking, keep searching through proper means, and pray Istikhara for each proposal."
      },
      {
        "question": "Can I make dua to marry a specific person?",
        "answer": "You can ask Allah to make it happen if it is good for you both, and to turn it away if it is not. That is the meaning of Istikhara."
      }
    ],
    "date": "2026-12-26"
  },
  {
    "id": "dua-for-exam-success",
    "need": "Exams & study",
    "title": "Dua for Exam Success, Memory and Studying",
    "hinglishTitle": "Imtihan mein kamyabi ki dua",
    "description": "Dua for exams from the Quran: Rabbi zidni ilma (20:114) and Rabbi-shrah li sadri (20:25-28), with Arabic, transliteration and meaning in English and Hinglish.",
    "keywords": "dua for exam, dua for exam success, dua for success in exam, dua for studying, dua for memory, imtihan ki dua, dua before exam, rabbi zidni ilma",
    "answer": "Before studying and before an exam, read \"Rabbi zidni 'ilma\" (Quran 20:114), which means \"My Lord, increase me in knowledge\". Before the paper or an interview, add the dua of Musa (peace be upon him): \"Rabbi-shrah li sadri, wa yassir li amri\" (Quran 20:25-28), asking for a calm heart and an easy task.",
    "primary": {
      "arabic": "رَّبِّ زِدْنِى عِلْمًا",
      "transliteration": "Rabbi zidni 'ilma.",
      "translation": "My Lord, increase me in knowledge.",
      "hinglish": "Aye mere Rab, mere ilm mein izaafa farma.",
      "source": "Quran 20:114",
      "sourceNote": "Allah taught the Prophet (peace be upon him) to say this, Surah Ta-Ha."
    },
    "more": [
      {
        "heading": "Before the paper or a viva",
        "arabic": "رَبِّ ٱشْرَحْ لِى صَدْرِى\nوَيَسِّرْ لِىٓ أَمْرِى\nوَٱحْلُلْ عُقْدَةً مِّن لِّسَانِى\nيَفْقَهُوا۟ قَوْلِى",
        "transliteration": "Rabbi-shrah li sadri, wa yassir li amri, wahlul 'uqdatan min lisani, yafqahu qawli.",
        "translation": "My Lord, open my heart for me, make my task easy for me, and untie the knot from my tongue so that they understand my speech.",
        "hinglish": "Aye mere Rab, mera seena khol de, mera kaam aasaan kar de, aur meri zabaan ki girah khol de taaki log meri baat samjhein.",
        "source": "Quran 20:25-28",
        "sourceNote": "The dua of Musa (peace be upon him) before speaking to Pharaoh."
      }
    ],
    "when": [
      "Each time you sit down to study.",
      "On the morning of the exam and just before the paper starts.",
      "Before a presentation, interview or viva."
    ],
    "how": [
      "Say it, then study. The dua asks for knowledge to grow, and that happens through the work.",
      "Sleep properly the night before; a rested mind remembers better.",
      "After the exam, thank Allah and leave the result to Him."
    ],
    "note": "There is no authentic dua that guarantees marks or replaces preparation. Be wary of \"wazifa for 100% success\" claims.",
    "service": {
      "href": "/services/spiritual-guidance",
      "label": "Ask a scholar"
    },
    "faqs": [
      {
        "question": "Which dua should I read before an exam?",
        "answer": "Read \"Rabbi zidni 'ilma\" (Quran 20:114) and \"Rabbi-shrah li sadri, wa yassir li amri\" (Quran 20:25-28)."
      },
      {
        "question": "Is there a dua for memory?",
        "answer": "\"Rabbi zidni 'ilma\" is the Quranic dua for increase in knowledge and is the one commonly read for memory and understanding."
      },
      {
        "question": "Imtihan ki dua kya hai?",
        "answer": "\"Rabbi zidni 'ilma\" padhein, aur paper se pehle \"Rabbi-shrah li sadri wa yassir li amri\". Dono Surah Ta-Ha mein hain."
      }
    ],
    "date": "2026-12-26"
  },
  {
    "id": "dua-for-parents",
    "need": "Parents",
    "title": "Dua for Parents: Mercy, Health and Forgiveness",
    "hinglishTitle": "Walidain ke liye dua",
    "description": "Walidain ke liye dua from the Quran (17:24 and 14:41), with Arabic, Roman transliteration and meaning in English and Hinglish. For living and deceased parents.",
    "keywords": "dua for parents, walidain ke liye dua, dua for mother, dua for father, dua for parents health, maa baap ke liye dua, rabbir hamhuma",
    "answer": "The dua Allah Himself teaches for parents is \"Rabbi-rhamhuma kama rabbayani saghira\" (Quran 17:24): \"My Lord, have mercy on them both as they raised me when I was small\". It can be read for parents who are alive and for those who have passed away.",
    "primary": {
      "arabic": "رَّبِّ ٱرْحَمْهُمَا كَمَا رَبَّيَانِى صَغِيرًا",
      "transliteration": "Rabbi-rhamhuma kama rabbayani saghira.",
      "translation": "My Lord, have mercy on them both, as they raised me when I was small.",
      "hinglish": "Aye mere Rab, in dono par reham farma jaise inhone bachpan mein meri parwarish ki.",
      "source": "Quran 17:24",
      "sourceNote": "Surah al-Isra, in the verses commanding kindness to parents."
    },
    "more": [
      {
        "heading": "For their forgiveness",
        "arabic": "رَبَّنَا ٱغْفِرْ لِى وَلِوَٰلِدَىَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ ٱلْحِسَابُ",
        "transliteration": "Rabbana-ghfir li wa li-walidayya wa lil-mu'minina yawma yaqumul-hisab.",
        "translation": "Our Lord, forgive me, my parents and the believers on the Day the reckoning takes place.",
        "hinglish": "Aye hamare Rab, mujhe, mere walidain ko aur tamaam imaan walon ko us din bakhsh de jis din hisaab qayam hoga.",
        "source": "Quran 14:41",
        "sourceNote": "The dua of Ibrahim (peace be upon him), Surah Ibrahim."
      }
    ],
    "when": [
      "After every salah.",
      "When a parent is unwell, travelling or worried.",
      "For parents who have passed away, at any time."
    ],
    "how": [
      "Say it with their faces in mind, and name what you want for them.",
      "Let the dua show in how you speak to them: gently, without impatience.",
      "For deceased parents, also give charity on their behalf and keep their ties of kinship."
    ],
    "note": "Serving your parents while they are alive is itself among the best duas you can make for them.",
    "service": {
      "href": "/services/personalised-dua-and-quranic-healing",
      "label": "Ask for a personal dua"
    },
    "faqs": [
      {
        "question": "Walidain ke liye kaun si dua hai?",
        "answer": "Quran ki dua \"Rabbi-rhamhuma kama rabbayani saghira\" (17:24) aur \"Rabbana-ghfir li wa li-walidayya\" (14:41) padhein."
      },
      {
        "question": "Can I read this dua for parents who have died?",
        "answer": "Yes. Asking mercy and forgiveness for deceased parents is established, and both duas are read for them."
      },
      {
        "question": "Which dua is for a mother's or father's health?",
        "answer": "Read \"Rabbi-rhamhuma\" for mercy, and the dua for shifa, \"Allahumma Rabban-nas, adhhibil-ba's\", for their recovery."
      }
    ],
    "date": "2026-12-26"
  },
  {
    "id": "dua-for-forgiveness",
    "need": "Forgiveness",
    "title": "Dua for Forgiveness: Sayyid al-Istighfar",
    "hinglishTitle": "Maghfirat ki dua",
    "description": "Sayyid al-Istighfar, the best dua for forgiveness from Sahih al-Bukhari, with Arabic, Roman transliteration and meaning in English and Hinglish.",
    "keywords": "dua for forgiveness, maghfirat ki dua, sayyidul istighfar, dua for forgiveness of sins, dua for repentance, astaghfar ki dua, tauba ki dua",
    "answer": "The Prophet (peace be upon him) called this the best way of asking forgiveness, Sayyid al-Istighfar: \"Allahumma anta Rabbi, la ilaha illa anta, khalaqtani wa ana 'abduk...\". It is recorded in Sahih al-Bukhari and is read in the morning and in the evening.",
    "primary": {
      "arabic": "اللَّهُمَّ أَنْتَ رَبِّي، لاَ إِلَهَ إِلاَّ أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَىَّ وَأَبُوءُ لَكَ بِذَنْبِي، فَاغْفِرْ لِي، فَإِنَّهُ لاَ يَغْفِرُ الذُّنُوبَ إِلاَّ أَنْتَ",
      "transliteration": "Allahumma anta Rabbi, la ilaha illa anta, khalaqtani wa ana 'abduka, wa ana 'ala 'ahdika wa wa'dika mastata't, a'udhu bika min sharri ma sana't, abu'u laka bi ni'matika 'alayya, wa abu'u laka bi dhanbi, faghfir li, fa innahu la yaghfirudh-dhunuba illa anta.",
      "translation": "O Allah, You are my Lord. There is no god but You. You created me and I am Your servant, and I keep to Your covenant and promise as far as I am able. I seek refuge in You from the evil of what I have done. I acknowledge Your favour upon me and I acknowledge my sin, so forgive me, for no one forgives sins except You.",
      "hinglish": "Aye Allah, Tu mera Rab hai, Tere siwa koi maabood nahin. Tune mujhe paida kiya aur main Tera banda hoon, aur jahan tak mujhse ho sake Tere ahd aur waade par qayam hoon. Main apne kiye ke shar se Teri panaah maangta hoon. Main Teri nematon ka iqraar karta hoon aur apne gunaah ka bhi, to mujhe bakhsh de, kyunki Tere siwa gunaahon ko koi nahin bakhshta.",
      "source": "Sahih al-Bukhari 6306",
      "sourceNote": "Narrated by Shaddad ibn Aws (may Allah be pleased with him)."
    },
    "more": [
      {
        "heading": "The dua of Adam and Hawwa",
        "arabic": "رَبَّنَا ظَلَمْنَآ أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ ٱلْخَـٰسِرِينَ",
        "transliteration": "Rabbana zalamna anfusana wa in lam taghfir lana wa tarhamna lanakunanna minal-khasirin.",
        "translation": "Our Lord, we have wronged ourselves. If You do not forgive us and have mercy on us, we will surely be among the losers.",
        "hinglish": "Aye hamare Rab, humne apni jaanon par zulm kiya. Agar Tu humein na bakhshe aur hum par reham na kare to hum zaroor nuqsaan uthane walon mein se honge.",
        "source": "Quran 7:23",
        "sourceNote": "Surah al-A'raf."
      }
    ],
    "when": [
      "Once in the morning and once in the evening.",
      "Straight after a sin, without waiting to feel worthy.",
      "In the last third of the night and after salah."
    ],
    "how": [
      "Admit the sin to Allah plainly, as the dua itself does.",
      "Stop the act and intend not to return to it.",
      "If you wronged a person, put it right with them as well."
    ],
    "note": "No sin is too large to bring to Allah. Do not let shame keep you from asking; asking is exactly what is wanted from you.",
    "service": {
      "href": "/services/spiritual-guidance",
      "label": "Speak to a scholar"
    },
    "faqs": [
      {
        "question": "Which is the best dua for forgiveness?",
        "answer": "Sayyid al-Istighfar: \"Allahumma anta Rabbi, la ilaha illa anta, khalaqtani wa ana 'abduk...\". The Prophet (peace be upon him) called it the best form of seeking forgiveness (Sahih al-Bukhari 6306)."
      },
      {
        "question": "Maghfirat ki dua kaun si hai?",
        "answer": "Sayyid al-Istighfar padhein, aur Quran ki dua \"Rabbana zalamna anfusana\" (7:23). Subah aur shaam dono waqt."
      },
      {
        "question": "Will Allah forgive a sin I keep repeating?",
        "answer": "Keep repenting each time and keep trying to stop. Sincere repentance is accepted, and falling again is a reason to return, not to give up."
      }
    ],
    "date": "2026-12-26"
  },
  {
    "id": "dua-for-hardship",
    "need": "Hardship",
    "title": "Dua for Hardship and Difficult Times",
    "hinglishTitle": "Mushkil waqt ki dua",
    "description": "Mushkil aur pareshani ki dua from the Quran: the dua of Yunus (21:87) and Hasbunallah (3:173), with Arabic, transliteration and meaning in English and Hinglish.",
    "keywords": "dua for hardship, dua for difficult times, mushkil ki dua, pareshani ki dua in quran, dua of yunus, la ilaha illa anta subhanaka, hasbunallahu wa ni'mal wakeel, dua for ease",
    "answer": "In hardship, read the dua of Yunus (peace be upon him): \"La ilaha illa anta, subhanaka, inni kuntu minaz-zalimin\" (Quran 21:87). He said it from inside the whale, and Allah rescued him. The Prophet (peace be upon him) said that no Muslim makes dua with it for anything except that Allah answers him.",
    "primary": {
      "arabic": "لَّآ إِلَـٰهَ إِلَّآ أَنتَ سُبْحَـٰنَكَ إِنِّى كُنتُ مِنَ ٱلظَّـٰلِمِينَ",
      "transliteration": "La ilaha illa anta, subhanaka, inni kuntu minaz-zalimin.",
      "translation": "There is no god but You. Glory be to You. Indeed, I have been among the wrongdoers.",
      "hinglish": "Tere siwa koi maabood nahin, Tu paak hai. Beshak main hi qasoorwaron mein se tha.",
      "source": "Quran 21:87",
      "sourceNote": "Its virtue is reported in Jami' at-Tirmidhi 3505, narrated by Sa'd (may Allah be pleased with him)."
    },
    "more": [
      {
        "heading": "When people or problems overwhelm you",
        "arabic": "حَسْبُنَا ٱللَّهُ وَنِعْمَ ٱلْوَكِيلُ",
        "transliteration": "Hasbunallahu wa ni'mal-wakil.",
        "translation": "Allah is enough for us, and He is the best one to rely on.",
        "hinglish": "Humein Allah kaafi hai, aur wahi behtareen kaarsaaz hai.",
        "source": "Quran 3:173",
        "sourceNote": "Said by the believers when they were told an army had gathered against them, Surah Aal 'Imran."
      }
    ],
    "when": [
      "When a problem feels like it has no way out.",
      "In sujood and in the last part of the night.",
      "When fear of people or of an outcome takes hold."
    ],
    "how": [
      "Begin by admitting your own shortcomings, as Yunus (peace be upon him) did, then ask.",
      "Repeat it through the day; it is short enough to keep on the tongue.",
      "Take the practical step in front of you while you wait for the opening."
    ],
    "note": "Relief comes on Allah's timing. If the weight of a situation is affecting your sleep, health or safety, reach out to family, a counselor or a doctor as well.",
    "service": {
      "href": "/services/islamic-counseling",
      "label": "Talk to an Islamic counselor"
    },
    "faqs": [
      {
        "question": "Which dua should I read in difficult times?",
        "answer": "Read the dua of Yunus, \"La ilaha illa anta, subhanaka, inni kuntu minaz-zalimin\" (Quran 21:87), and \"Hasbunallahu wa ni'mal-wakil\" (Quran 3:173)."
      },
      {
        "question": "Mushkil waqt mein kaun si dua padhein?",
        "answer": "Yunus (alaihis salam) ki dua \"La ilaha illa anta subhanaka inni kuntu minaz-zalimin\" padhein. Tirmidhi 3505 mein hai ke is dua ke saath maangi gayi dua qubool hoti hai."
      },
      {
        "question": "How many times should I read the dua of Yunus?",
        "answer": "No number is fixed in the hadith. Read it as often as you can, with attention to its meaning."
      }
    ],
    "date": "2026-12-26"
  },
  {
    "id": "dua-for-travelling",
    "need": "Travel",
    "title": "Dua for Travelling: Safar Ki Dua",
    "hinglishTitle": "Safar ki dua",
    "description": "Safar ki dua from the Quran (43:13-14), read by the Prophet (peace be upon him) when setting out. Arabic, transliteration and meaning in English and Hinglish.",
    "keywords": "dua for travelling, safar ki dua, dua for journey, dua for safar, travel dua, subhanallazi sakhara lana haza, dua when leaving for a trip",
    "answer": "When you board a vehicle to travel, read \"Subhanalladhi sakhkhara lana hadha wa ma kunna lahu muqrinin, wa inna ila Rabbina lamunqalibun\" (Quran 43:13-14). The Prophet (peace be upon him) said \"Allahu Akbar\" three times and then read these words when he set out on a journey (Sahih Muslim 1342).",
    "primary": {
      "arabic": "سُبْحَـٰنَ ٱلَّذِى سَخَّرَ لَنَا هَـٰذَا وَمَا كُنَّا لَهُۥ مُقْرِنِينَ\nوَإِنَّآ إِلَىٰ رَبِّنَا لَمُنقَلِبُونَ",
      "transliteration": "Subhanalladhi sakhkhara lana hadha wa ma kunna lahu muqrinin, wa inna ila Rabbina lamunqalibun.",
      "translation": "Glory be to the One who has placed this at our service; we could not have done it by ourselves. And indeed, to our Lord we will surely return.",
      "hinglish": "Paak hai woh zaat jisne is sawari ko hamare bas mein kar diya, warna hum ise qaabu mein nahin la sakte the. Aur beshak hum apne Rab hi ki taraf lautne wale hain.",
      "source": "Quran 43:13-14",
      "sourceNote": "Surah az-Zukhruf. Reported as the Prophet's practice when starting a journey in Sahih Muslim 1342, narrated by Ibn 'Umar (may Allah be pleased with them)."
    },
    "more": [],
    "when": [
      "When you sit in a car, bus, train or plane to begin a journey.",
      "When you start the return journey as well.",
      "For daily commutes too, if you wish; it is a remembrance of Allah's favour."
    ],
    "how": [
      "Say \"Allahu Akbar\" three times, then read the dua.",
      "Ask Allah in your own words for safety, ease and a good return.",
      "Tell your family your plans and take the usual precautions for the road."
    ],
    "note": "The fuller wording in Sahih Muslim continues with a request for righteousness, ease on the journey and protection for the family left behind.",
    "service": {
      "href": "/services/spiritual-guidance",
      "label": "Ask a scholar"
    },
    "faqs": [
      {
        "question": "Safar ki dua kya hai?",
        "answer": "\"Subhanalladhi sakhkhara lana hadha wa ma kunna lahu muqrinin, wa inna ila Rabbina lamunqalibun\" (Quran 43:13-14). Sawari par baithte waqt padhi jaati hai."
      },
      {
        "question": "Which dua do I read before travelling?",
        "answer": "Say \"Allahu Akbar\" three times, then \"Subhanalladhi sakhkhara lana hadha...\", as the Prophet (peace be upon him) did (Sahih Muslim 1342)."
      },
      {
        "question": "Can I read the travel dua on a flight?",
        "answer": "Yes. It is read when boarding any means of travel, whether a car, train or aeroplane."
      }
    ],
    "date": "2026-12-26"
  }
];

/** Second batch (duasBatch2.ts) was chosen from the questions visitors send in. */
export const duas: Dua[] = [...duasBatch1, ...duasBatch2];

export function getDua(id: string): Dua | undefined {
  return duas.find((d) => d.id === id);
}
