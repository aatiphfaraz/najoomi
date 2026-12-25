import React from "react";
import Link from "next/link";
import { Article } from "@/types/articleType";

const h2 = "text-xl sm:text-2xl text-primary font-bold mt-8 mb-3";
const link = "text-[#15577a] font-semibold underline underline-offset-4 decoration-[#fde68a]";
const th = "border border-[#b6894a]/30 px-3 py-2 text-left bg-[#fcf8ef] text-[#15577a]";
const td = "border border-[#b6894a]/20 px-3 py-2 align-top";

type ArticleInput = Pick<Article, "id" | "title" | "description" | "date" | "image" | "category" | "keywords" | "faqs" | "contentBody">;

/** Fills in the repeated metadata fields of the Article type. */
function makeArticle(input: ArticleInput): Article {
  return {
    ...input,
    publisher: "Najoomi",
    rating: "general",
    audience: "all",
    subject: input.title,
    summary: input.description,
    classification: input.category,
    appleMobileWebAppCapable: "yes",
    appleMobileWebAppTitle: "Najoomi",
    appleMobileWebAppStatusBarStyle: "black-translucent",
    contentLanguage: "en",
    xUaCompatible: "IE=edge",
    dcTitle: input.title,
    dcDescription: input.description,
    dcPublisher: "Najoomi",
    dcLanguage: "en",
    dcSubject: input.title,
  };
}

export const moreArticles: Article[] = [
  makeArticle({
    id: "what-is-quran-khani",
    title: "What Is Quran Khani? Meaning, Method and How to Arrange One at Home",
    description:
      "Quran Khani is a gathering where the Quran is recited and dua is made. Learn what it means, when it is held, how to arrange one at home and what scholars say.",
    date: "2026-12-25",
    image: "/services/quran-khani.jpg",
    category: "Quran, Worship, Islamic Traditions",
    keywords:
      "what is quran khani, quran khani meaning, quran khani at home, quran khani in islam, qurankhani, khatm e quran, isal e sawab",
    faqs: [
      {
        question: "What is Quran Khani?",
        answer:
          "Quran Khani is a Persian-Urdu term meaning 'reading the Quran'. It refers to a gathering, common in South Asia, where the Quran is recited, often in full, and followed by a collective dua for blessings, healing or a deceased relative.",
      },
      {
        question: "How do you do Quran Khani at home?",
        answer:
          "Make your intention, decide whether to complete the whole Quran or selected surahs, prepare a clean quiet space with copies of the Quran, invite people who can recite correctly, share the paras between them, and close with a dua. Food is optional.",
      },
      {
        question: "Which surahs are recited in a Quran Khani?",
        answer:
          "Either the entire Quran is completed, or selected surahs are recited, most commonly Surah Yaseen, Surah Ar-Rahman, Surah Al-Mulk, Surah Al-Baqarah, Ayat al-Kursi and the last three surahs.",
      },
      {
        question: "Is Quran Khani allowed in Islam?",
        answer:
          "Reciting the Quran and making dua are acts of worship by agreement. Scholars differ on whether the reward reaches the deceased and on holding organised gatherings on fixed days. It should not be treated as obligatory or tied to specific days as a religious requirement.",
      },
      {
        question: "Can Quran Khani be done online?",
        answer:
          "Yes. Qualified reciters can complete the recitation and make dua while the family joins by video call, which helps when relatives live in different cities or countries.",
      },
    ],
    contentBody: (
      <>
        <p>
          <strong>Quran Khani</strong> (قرآن خوانی) means &ldquo;reading the Quran&rdquo;. In India, Pakistan and Bangladesh the phrase
          describes a gathering where family, friends or invited reciters read the Quran together and then make dua. It is one of the
          most familiar religious customs in South Asian Muslim homes, and also one that people often ask questions about.
        </p>

        <h2 className={h2}>The meaning of Quran Khani</h2>
        <p>
          <em>Khani</em> comes from the Persian verb for reading or reciting. A Quran Khani usually aims to complete the whole Quran
          (a <em>khatm</em>) in one sitting by dividing the 30 paras among those present. Some families instead recite chosen surahs.
          The gathering ends with a dua asking Allah to accept the recitation.
        </p>

        <h2 className={h2}>Why families hold a Quran Khani</h2>
        <ul className="list-disc ml-6">
          <li>To seek barakah when moving into a new house or starting a business</li>
          <li>To pray for someone who is sick or facing hardship</li>
          <li>To make dua for a relative who has died</li>
          <li>To give thanks after a blessing such as a birth, a recovery or a safe return</li>
        </ul>

        <h2 className={h2}>How to arrange a Quran Khani at home</h2>
        <ol className="list-decimal ml-6">
          <li><strong>Intention.</strong> Be clear that it is for the sake of Allah.</li>
          <li><strong>Plan the recitation.</strong> A full khatm needs roughly one reciter per para to finish in about an hour.</li>
          <li><strong>Prepare the space.</strong> Clean, quiet, with enough copies of the Quran or separate paras.</li>
          <li><strong>Recite properly.</strong> With wudu, with tajweed and without rushing.</li>
          <li><strong>Make dua.</strong> For the household, the sick, the deceased and the wider ummah.</li>
        </ol>
        <p>
          Serving food is a generous custom but not part of the worship. A simple gathering is closer to the spirit of the Quran than
          an expensive one.
        </p>

        <h2 className={h2}>What scholars say</h2>
        <p>
          No one disputes the virtue of reciting the Quran. The discussion is about two things. First, whether the reward of recitation
          can be gifted to someone who has died: many Hanafi and Hanbali scholars say it can, while others limit this to what the texts
          mention directly, such as dua, charity and Hajj on someone&rsquo;s behalf. Second, whether fixing gatherings on particular
          days has a basis in the Sunnah. Scholars who allow Quran Khani still caution against treating it as compulsory, fixing days
          as a religious rule, or turning it into a social display.
        </p>
        <p>
          A balanced approach is to recite often, keep it sincere and simple, and not to look down on those who follow a different
          scholarly view.
        </p>

        <h2 className={h2}>When you cannot gather people</h2>
        <p>
          If your family is spread across cities, or you do not have enough people who can recite fluently, Najoomi can arrange an{" "}
          <Link href="/services/quran-khani-and-recitation" className={link}>online Quran Khani</Link> with qualified reciters, which
          you join live from home.
        </p>
      </>
    ),
  }),

  makeArticle({
    id: "what-is-adad-in-islam-abjad-786",
    title: "What Is Adad in Islam? Abjad Numbers, 786 and Ilm ul Adad Explained",
    description:
      "Adad means number. Learn how the Abjad system gives each Arabic letter a value, why Bismillah equals 786, and what Islam says about Ilm ul Adad.",
    date: "2026-12-25",
    image: "/services/ilm-e-adad.jpg",
    category: "Islamic Numerology, Islamic History",
    keywords:
      "what is adad in islam, adad meaning in islam, ilm ul adad, ilm ul adad in islam, abjad numbers, 786 meaning, islamic numerology, ilm e abjad",
    faqs: [
      {
        question: "What does Adad mean in Islam?",
        answer:
          "Adad (عدد) is the Arabic word for number. In Ilm ul Adad it refers to the numerical value of a word, found by adding the Abjad values of its Arabic letters.",
      },
      {
        question: "Why is 786 used for Bismillah?",
        answer:
          "In the Abjad system the letters of Bismillah ir-Rahman ir-Rahim add up to 786. Writing 786 is a South Asian custom; it is not a replacement for saying or writing Bismillah itself, and scholars advise writing the actual words.",
      },
      {
        question: "What is the Abjad value of Allah and Muhammad?",
        answer: "The name Allah (الله) has an Abjad value of 66 and Muhammad (محمد) has a value of 92.",
      },
      {
        question: "Is Ilm ul Adad the same as numerology?",
        answer:
          "It is often called Islamic numerology because both work with numbers and names. Ilm ul Adad is based specifically on the Abjad values of Arabic letters and, used properly, is a tool for reflection rather than prediction.",
      },
      {
        question: "Is it haram to use Ilm ul Adad?",
        answer:
          "Using Abjad numbers to write dates or study texts is permissible. Using numbers to claim knowledge of the unseen or to predict the future is not permitted, because only Allah knows the unseen. Scholars differ on reflective uses in between.",
      },
    ],
    contentBody: (
      <>
        <p>
          <strong>Adad</strong> (عدد) is simply the Arabic word for &ldquo;number&rdquo;; its plural is <em>a&rsquo;dad</em>.
          When people speak of <strong>Ilm ul Adad</strong>, the knowledge of numbers, they mean the practice of finding the numerical
          value of a name or phrase using the Arabic alphabet.
        </p>

        <h2 className={h2}>The Abjad system</h2>
        <p>
          Arabic letters were used as numbers long before the digits we use today. The system is called <strong>Abjad</strong> after its
          first four letters: Alif, Ba, Jim, Dal. The 28 letters are grouped into eight memory words, and each letter has one value:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th scope="col" className={th}>Range</th>
                <th scope="col" className={th}>Letters and values</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className={td}>Units</td><td className={td}>ا 1, ب 2, ج 3, د 4, ه 5, و 6, ز 7, ح 8, ط 9</td></tr>
              <tr><td className={td}>Tens</td><td className={td}>ي 10, ك 20, ل 30, م 40, ن 50, س 60, ع 70, ف 80, ص 90</td></tr>
              <tr><td className={td}>Hundreds</td><td className={td}>ق 100, ر 200, ش 300, ت 400, ث 500, خ 600, ذ 700, ض 800, ظ 900</td></tr>
              <tr><td className={td}>Thousand</td><td className={td}>غ 1000</td></tr>
            </tbody>
          </table>
        </div>

        <h2 className={h2}>Why Bismillah is written as 786</h2>
        <p>
          Add the letters of <span dir="rtl">بسم الله الرحمن الرحيم</span> and the total is <strong>786</strong>. In the subcontinent it
          became a custom to write 786 at the top of letters, partly out of concern that paper bearing Allah&rsquo;s name might be
          thrown away. The number is a shorthand, not an act of worship in itself, and scholars generally advise writing or saying the
          actual Bismillah.
        </p>

        <h2 className={h2}>How Muslims historically used Abjad numbers</h2>
        <ul className="list-disc ml-6">
          <li><strong>Chronograms:</strong> poets composed a phrase whose letters added up to the year of a building or a death.</li>
          <li><strong>Numbering:</strong> sections of books and astronomical tables were numbered with letters.</li>
          <li><strong>Memory aids:</strong> students memorised numbers as words.</li>
        </ul>

        <h2 className={h2}>From numbers to Ilm ul Adad</h2>
        <p>
          Ilm ul Adad goes a step further and reflects on the number of a person&rsquo;s name and date of birth. The total is reduced
          to a single digit, and each digit is traditionally linked to certain qualities. People use it when thinking about names for a
          child, or when considering a marriage proposal. You can see how the calculation works with our free{" "}
          <Link href="/tools/ilm-ul-adad-calculator" className={link}>Ilm ul Adad calculator</Link>.
        </p>

        <h2 className={h2}>What Islam says</h2>
        <p>
          The Quran is clear that knowledge of the unseen belongs to Allah: &ldquo;Say: None in the heavens and the earth knows the
          unseen except Allah&rdquo; (Surah An-Naml 27:65). Any practice that claims to reveal the future contradicts this. For that
          reason, Ilm ul Adad may only be approached as reflection and never as fortune-telling, and it must not replace dua, Istikhara
          or sound advice. Some scholars discourage it altogether as a precaution, and that view deserves respect.
        </p>
        <p>
          If you would like to explore it responsibly with a practitioner, see our{" "}
          <Link href="/services/ilm-e-adad" className={link}>Ilm-e-Adad service</Link>.
        </p>
      </>
    ),
  }),

  makeArticle({
    id: "najoomi-meaning",
    title: "Najoomi Meaning: What the Word Means and Where It Comes From",
    description:
      "Najoomi comes from the Arabic najm, meaning star. Learn the meaning of Najoomi and Ilm-e-Najoom in Urdu, what Islam says about astrology, and how we use the name.",
    date: "2026-12-25",
    image: "/services/spritual-guidance.jpg",
    category: "Islamic Terms, Language",
    keywords:
      "najoomi meaning, najoomi meaning in english, najoomi in islam, ilm e najoom meaning, najumi meaning, what is a najoomi",
    faqs: [
      {
        question: "What is the meaning of Najoomi?",
        answer:
          "Najoomi (نجومی) is an Urdu and Persian word derived from the Arabic najm, meaning star. It traditionally means a person who studies the stars, that is, an astrologer or astronomer.",
      },
      {
        question: "What does Ilm-e-Najoom mean?",
        answer:
          "Ilm-e-Najoom (علم نجوم) means 'the knowledge of the stars'. Historically it covered both astronomy, used for prayer times, the qibla and the calendar, and astrology, the attempt to read events from the stars.",
      },
      {
        question: "Is going to a Najoomi allowed in Islam?",
        answer:
          "Consulting someone who claims to know the unseen or to foretell the future is prohibited in Islam. Studying the stars for directions, prayer times and the calendar is permitted. On Najoomi.in the word refers to spiritual guides who advise from the Quran and Sunnah, not fortune-tellers.",
      },
      {
        question: "What is Najoomi.in?",
        answer:
          "Najoomi.in is an online platform that connects Muslims with verified Islamic spiritual guides and faith-based therapists for private consultations such as Istikhara guidance, Ruqyah, dream interpretation and Islamic counseling.",
      },
    ],
    contentBody: (
      <>
        <p>
          <strong>Najoomi</strong> (نجومی), also spelled Najumi, is a word used in Urdu, Hindi and Persian. It comes from the Arabic{" "}
          <em>najm</em> (نجم), &ldquo;star&rdquo;, whose plural is <em>nujum</em>. A Najoomi is literally &ldquo;one of the stars&rdquo;:
          a person who studies them.
        </p>

        <h2 className={h2}>Najoomi meaning in English</h2>
        <p>
          The usual English translation is <strong>astrologer</strong>. In older texts the same word could also mean an astronomer,
          because the study of the sky was one field before the two were separated.
        </p>

        <h2 className={h2}>Ilm-e-Najoom: two different things</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th scope="col" className={th}>Branch</th>
                <th scope="col" className={th}>What it does</th>
                <th scope="col" className={th}>Islamic view</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={td}>Astronomy (ilm al-falak)</td>
                <td className={td}>Uses the sun, moon and stars for direction, prayer times, the qibla and the calendar.</td>
                <td className={td}>Permitted and encouraged; the Quran mentions the stars as guidance for travellers (16:16).</td>
              </tr>
              <tr>
                <td className={td}>Astrology (tanjim)</td>
                <td className={td}>Claims the stars determine character and future events.</td>
                <td className={td}>Prohibited when it involves claiming knowledge of the unseen.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className={h2}>Najoomi in Islam</h2>
        <p>
          Islam teaches that only Allah knows what will happen. The Prophet ﷺ warned against going to fortune-tellers and believing what
          they say. So a Muslim does not seek predictions about marriage, wealth or death from the stars or from anyone who claims
          hidden knowledge.
        </p>

        <h2 className={h2}>Why our platform is called Najoomi</h2>
        <p>
          In everyday South Asian usage, people often say &ldquo;Najoomi&rdquo; for the person they turn to with life&rsquo;s difficult
          questions. We chose the name because it is the word people already use when they look for guidance. What we offer under that
          name is different from fortune-telling: our guides help with{" "}
          <Link href="/services/istikhara-guidance" className={link}>Istikhara</Link>, dua,{" "}
          <Link href="/services/ruqyah-and-spiritual-cleansing" className={link}>Ruqyah</Link>,{" "}
          <Link href="/services/islamic-dream-interpretation" className={link}>dream interpretation</Link> and{" "}
          <Link href="/services/islamic-counseling" className={link}>Islamic counseling</Link>, based on the Quran and Sunnah.
          You can read more <Link href="/about" className={link}>about Najoomi</Link>.
        </p>
      </>
    ),
  }),

  makeArticle({
    id: "types-of-dreams-in-islam",
    title: "The 3 Types of Dreams in Islam and What to Do After a Bad Dream",
    description:
      "Islam describes three types of dreams: true dreams from Allah, bad dreams from Shaytan and dreams from the self. Learn how to tell them apart and what the Sunnah advises.",
    date: "2026-12-25",
    image: "/services/dream-interpretation.jpg",
    category: "Dreams, Sunnah, Spiritual Wellness",
    keywords:
      "types of dreams in islam, dreams in islam, bad dream in islam what to do, true dreams islam, ruya, islamic dream interpretation, meaning of dreams in islam",
    faqs: [
      {
        question: "What are the three types of dreams in Islam?",
        answer:
          "A true or good dream (ru'ya) from Allah, a bad dream (hulm) from Shaytan meant to cause fear or sadness, and dreams that come from a person's own thoughts and daily concerns.",
      },
      {
        question: "What should I do after a bad dream in Islam?",
        answer:
          "Seek refuge in Allah from Shaytan and from the evil of the dream, spit lightly to your left three times, turn onto your other side, pray if you wish, and do not tell anyone about it. Then it will not harm you.",
      },
      {
        question: "Do dreams come true in Islam?",
        answer:
          "Some dreams are true, and the Prophet ﷺ said the good dream is one of forty-six parts of prophethood. Most dreams, however, are from the self or from Shaytan and carry no message.",
      },
      {
        question: "Should I tell people about my dream?",
        answer:
          "Share a good dream only with someone who loves you or with a knowledgeable person. Do not share a bad dream with anyone.",
      },
      {
        question: "Can I make a decision based on a dream?",
        answer:
          "No. Dreams are not a source of Islamic rulings and should not be the sole basis for a major decision. Combine reflection with Istikhara, consultation and sound judgment.",
      },
    ],
    contentBody: (
      <>
        <p>
          Almost everyone wakes up at some point wondering what a dream meant. Islam gives a clear, calm framework: not every dream
          means something, and the ones that frighten you most are usually the ones to ignore.
        </p>

        <h2 className={h2}>The three types of dreams</h2>
        <p>The Prophet ﷺ said that dreams are of three kinds (reported by al-Bukhari and Muslim):</p>
        <ol className="list-decimal ml-6">
          <li><strong>The good dream (ru&rsquo;ya saliha)</strong>, which is glad tidings from Allah.</li>
          <li><strong>The distressing dream (hulm)</strong>, which is from Shaytan to cause grief.</li>
          <li><strong>What a person&rsquo;s own mind suggests (hadith an-nafs)</strong>, shaped by daily thoughts and worries.</li>
        </ol>

        <h2 className={h2}>How to tell them apart</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th scope="col" className={th}>Sign</th>
                <th scope="col" className={th}>True dream</th>
                <th scope="col" className={th}>Bad dream</th>
                <th scope="col" className={th}>From the self</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className={td}>Feeling on waking</td><td className={td}>Calm and clear</td><td className={td}>Fear or sadness</td><td className={td}>Neutral or muddled</td></tr>
              <tr><td className={td}>Content</td><td className={td}>Coherent, often brief</td><td className={td}>Disturbing or chaotic</td><td className={td}>Mirrors your day</td></tr>
              <tr><td className={td}>Memory</td><td className={td}>Remembered well</td><td className={td}>Vivid but unsettling</td><td className={td}>Fades quickly</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          The Prophet ﷺ also said that the most truthful in dreams are those most truthful in speech, and dreams seen in the last part
          of the night are considered more likely to be true.
        </p>

        <h2 className={h2}>What to do after a bad dream</h2>
        <ol className="list-decimal ml-6">
          <li>Seek refuge in Allah from Shaytan and from the evil of what you saw.</li>
          <li>Spit lightly to your left three times.</li>
          <li>Change the side you were sleeping on.</li>
          <li>Stand and pray two rak&rsquo;ahs if you wish.</li>
          <li>Do not tell anyone. The Prophet ﷺ said that it will then not harm you.</li>
        </ol>

        <h2 className={h2}>What to do after a good dream</h2>
        <ul className="list-disc ml-6">
          <li>Praise Allah for it.</li>
          <li>Feel hopeful, without relying on it or feeling superior.</li>
          <li>Tell only those who care for you or who have knowledge.</li>
        </ul>

        <h2 className={h2}>Sleeping with protection</h2>
        <ul className="list-disc ml-6">
          <li>Sleep in a state of wudu, on your right side.</li>
          <li>Recite Ayat al-Kursi, and Surah Al-Ikhlas, Al-Falaq and An-Nas three times.</li>
          <li>Say the supplications for sleep, and avoid going to bed angry or anxious where you can.</li>
        </ul>

        <h2 className={h2}>When to ask for an interpretation</h2>
        <p>
          If a calm, clear dream stays with you, or the same dream keeps returning, it is reasonable to ask someone knowledgeable.
          Najoomi&rsquo;s <Link href="/services/islamic-dream-interpretation" className={link}>Islamic dream interpretation</Link>{" "}
          service offers a private reading grounded in the Quran, the Sunnah and the classical tradition. If your dream troubles you
          night after night, our <Link href="/services/islamic-counseling" className={link}>Islamic counseling</Link> may also help.
        </p>
      </>
    ),
  }),
];
