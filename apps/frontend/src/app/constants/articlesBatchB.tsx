import React from "react";
import Link from "next/link";
import { Article } from "@/types/articleType";

const h2 = "scroll-mt-24";
const link = "transition-colors hover:text-gold-deep";
const th = "border-b border-line-strong bg-sand px-3 py-2.5 text-left text-[0.8rem] font-semibold uppercase tracking-[0.08em] text-primary";
const td = "border-b border-line px-3 py-3 align-top";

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

export const articlesBatchB: Article[] = [
  makeArticle({
    id: "tahajjud-namaz-ka-tarika",
    title: "Tahajjud Ki Namaz: Time, Niyat, Tarika and What to Ask in Dua",
    description:
      "Tahajjud ki namaz ka time, niyat aur tarika: when the night prayer begins and ends, how many rak'at to pray, the method step by step and what to ask in dua.",
    date: "2027-01-02",
    image: "/resources/tahajjud-namaz-ka-tarika.jpg",
    category: "Salah, Worship, Dua",
    keywords:
      "tahajjud ki namaz ka time, tahajjud ki namaz ki niyat, tahajjud ki namaz ka tarika, tahajjud ki dua, tahajjud namaz time, how to pray tahajjud, tahajjud rakat, last third of the night",
    faqs: [
      {
        question: "Tahajjud ki namaz ka time kya hai?",
        answer:
          "The time for Tahajjud begins once you have prayed Isha and ends when Fajr begins. The best part is the last third of the night, which you find by dividing the time between Maghrib and Fajr into three and counting back from Fajr.",
      },
      {
        question: "Tahajjud ki namaz ki niyat kaise karein?",
        answer:
          "The niyat is made in the heart, and there is no fixed Arabic formula for it. Knowing that you are standing to pray two rak'at of Tahajjud for the sake of Allah is enough. Saying it quietly in your own language is not a condition.",
      },
      {
        question: "Tahajjud mein kitni rakat hoti hain?",
        answer:
          "There is no fixed number. Tahajjud is prayed in sets of two rak'at, and the minimum is two. The night prayer of the Prophet ﷺ is reported as eleven or thirteen rak'at (Sahih al-Bukhari 1147, 1138), and many people pray between two and eight.",
      },
      {
        question: "Is it necessary to sleep before Tahajjud?",
        answer:
          "Scholars differ. Many say the name Tahajjud applies to prayer offered after waking from sleep, while others count any voluntary prayer after Isha. Both agree that night prayer offered before sleeping is valid and rewarded.",
      },
      {
        question: "Tahajjud ki dua kya hai? What should I ask for?",
        answer:
          "There is no single required dua. Begin by praising Allah, ask for forgiveness, and then ask for whatever lawful need you have in your own language. The dua the Prophet ﷺ made when he stood for Tahajjud is recorded in Sahih al-Bukhari 1120.",
      },
    ],
    contentBody: (
      <>
        <p>
          <strong>Tahajjud ki namaz</strong> is a voluntary (nafl) night prayer offered after Isha and before Fajr, ideally after
          some sleep and in the last third of the night. It is prayed in sets of two rak&rsquo;at, the niyat is made in the heart,
          and it is followed by your own dua. There is no fixed number of rak&rsquo;at and no special Arabic wording for the
          intention.
        </p>

        <h2 className={h2}>What is Tahajjud ki namaz?</h2>
        <p>
          The name comes from the Quran, where Allah tells the Prophet ﷺ to rise for prayer in part of the night as additional
          worship (Quran 17:79). The Quran also praises believers who leave their beds to call on their Lord in fear and hope
          (Quran 32:16) and who ask forgiveness in the hours before dawn (Quran 51:18). The Prophet ﷺ said that the most virtuous
          prayer after the obligatory prayers is the night prayer (Jami at-Tirmidhi 438).
        </p>
        <p>
          Tahajjud is not obligatory, and missing it is not a sin. It is an extra act of worship for anyone who wants a quiet,
          private time with Allah.
        </p>

        <h2 className={h2}>Tahajjud ki namaz ka time: when does it begin and end?</h2>
        <p>
          The time begins once you have prayed Isha and ends when the time of Fajr enters. A prayer anywhere in that window counts.
          The last third of the night is preferred because the Prophet ﷺ said that when the last third of the night remains, our
          Lord descends to the nearest heaven and says: who is calling upon Me, that I may answer him? Who is asking of Me, that I
          may give him? Who is seeking My forgiveness, that I may forgive him? (Sahih al-Bukhari 1145).
        </p>
        <p>
          To find the last third, measure the night from Maghrib to Fajr, divide it by three, and count one part back from Fajr.
          Here is an example; use the prayer timetable for your own city, because the times change through the year.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th scope="col" className={th}>Step</th>
                <th scope="col" className={th}>Example</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className={td}>Maghrib</td><td className={td}>6:00 pm</td></tr>
              <tr><td className={td}>Fajr begins</td><td className={td}>5:00 am</td></tr>
              <tr><td className={td}>Length of the night</td><td className={td}>11 hours</td></tr>
              <tr><td className={td}>One third of the night</td><td className={td}>3 hours 40 minutes</td></tr>
              <tr><td className={td}>Last third begins</td><td className={td}>1:20 am</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          You do not need to be awake for all of it. Waking twenty minutes before Fajr already places you inside the best part of
          the night.
        </p>

        <h2 className={h2}>Is it necessary to sleep before Tahajjud?</h2>
        <p>
          Aisha (may Allah be pleased with her) said that the Prophet ﷺ used to sleep in the early part of the night and stand to
          pray in its last part (Sahih al-Bukhari 1146). On this basis many scholars say the name Tahajjud belongs to prayer offered
          after waking from sleep, and they call voluntary prayer before sleeping <em>qiyam al-layl</em>. Other scholars count any
          voluntary prayer after Isha as Tahajjud. Both groups agree that the prayer is valid and rewarded either way, so if you
          doubt you will wake up, pray a few rak&rsquo;at before you sleep.
        </p>

        <h2 className={h2}>How many rak&rsquo;at are there in Tahajjud?</h2>
        <p>
          There is no fixed number. When a man asked about the night prayer, the Prophet ﷺ said it is two rak&rsquo;at followed by
          two rak&rsquo;at (Sahih al-Bukhari 1137). Aisha reported that he did not pray more than eleven rak&rsquo;at at night, in
          Ramadan or outside it (Sahih al-Bukhari 1147), and Ibn Abbas reported thirteen (Sahih al-Bukhari 1138). The minimum is
          two. A small amount kept up is better than a large amount abandoned: the Prophet ﷺ said the most beloved deed to Allah is
          the most regular one, even if it is little (Sahih al-Bukhari 6464).
        </p>

        <h2 className={h2}>Tahajjud ki namaz ki niyat: what do you say?</h2>
        <p>
          Niyyah is an act of the heart. No fixed Arabic formula is required for Tahajjud ki niyat. It is enough to know, as you
          stand, that you are praying two rak&rsquo;at of Tahajjud for the sake of Allah. Some people also say this quietly in Urdu
          or their own language to help them focus, but it is not a condition of the prayer.
        </p>

        <h2 className={h2}>Tahajjud ki namaz ka tarika: how do you pray it step by step?</h2>
        <ol className="list-decimal ml-6">
          <li><strong>Plan before you sleep.</strong> Pray Isha, intend to wake up and set an alarm.</li>
          <li><strong>Wake and make wudu.</strong> Remember Allah as you get up, then make wudu calmly.</li>
          <li><strong>Make your niyat and begin.</strong> Face the qibla, intend Tahajjud in your heart and say the opening takbir.</li>
          <li>
            <strong>Pray two rak&rsquo;at.</strong> Pray them like any nafl prayer: Surah al-Fatiha and any surah or verses you know
            in each rak&rsquo;ah, then ruku, sujud, tashahhud and salam. No particular surah is required.
          </li>
          <li><strong>Repeat in twos.</strong> Add as many sets of two rak&rsquo;at as you can manage without rushing.</li>
          <li>
            <strong>End with Witr if you have not prayed it.</strong> If you left Witr for the end of the night, pray it now in the
            way you normally do. If you already prayed it after Isha, do not repeat it; the Prophet ﷺ said there are no two Witr in
            one night (Jami at-Tirmidhi 470). He also advised anyone who fears not waking up to pray Witr before sleeping (Sunan
            Ibn Majah 1187).
          </li>
          <li><strong>Make dua.</strong> Sit, raise your hands and speak to Allah.</li>
        </ol>

        <h2 className={h2}>What should you ask for in Tahajjud ki dua?</h2>
        <p>
          The hadith about the last third of the night names three things: calling on Allah, asking Him, and seeking His
          forgiveness. Begin with praise. When the Prophet ﷺ stood for Tahajjud he opened with a long dua praising Allah and then
          asked for forgiveness (Sahih al-Bukhari 1120). After that, ask for whatever lawful need you have, in your own words and
          your own language: forgiveness, guidance, relief from a difficulty, health, provision, your parents and children.
        </p>
        <p>
          Our pages on the <Link href="/resources/duas/dua-for-forgiveness" className={link}>dua for forgiveness</Link> and the{" "}
          <Link href="/resources/duas/dua-for-hardship" className={link}>dua for hardship</Link> give authentic wordings you can
          use. Allah says, &ldquo;I respond to the invocation of the supplicant when he calls upon Me&rdquo; (Quran 2:186). The
          answer comes in the way and at the time He knows is best, so keep making practical effort alongside your dua.
        </p>

        <h2 className={h2}>How can you wake up for Tahajjud?</h2>
        <ul className="list-disc ml-6">
          <li>Sleep soon after Isha, and keep dinner light and the phone away from the bed.</li>
          <li>
            Go to bed intending to pray. The Prophet ﷺ said that whoever does so and is then overcome by sleep has what he intended
            recorded for him, and his sleep is a charity from his Lord (Sunan an-Nasa&rsquo;i 1787).
          </li>
          <li>Put the alarm across the room, or ask a family member to wake you.</li>
          <li>Start small: two rak&rsquo;at fifteen minutes before Fajr, once or twice a week, then build up.</li>
          <li>
            Get up at the first alarm. The Prophet ﷺ said Shaytan ties three knots at the back of a sleeper&rsquo;s head, and that
            remembering Allah, making wudu and praying undo them one by one (Sahih al-Bukhari 1142).
          </li>
        </ul>

        <h2 className={h2}>When to speak to someone</h2>
        <p>
          Many people turn to Tahajjud during a difficulty that feels too heavy to carry alone. If you are unsure what to recite or
          how to word your dua, Najoomi&rsquo;s{" "}
          <Link href="/services/personalised-dua-and-quranic-healing" className={link}>personalised dua and Quranic healing</Link>{" "}
          service can suggest authentic supplications for your situation. If you would like help building a steady routine of
          worship, our <Link href="/services/spiritual-guidance" className={link}>spiritual guidance</Link> sessions are a private
          place to ask. No guide can promise an outcome; the prayer and the asking remain between you and Allah.
        </p>
      </>
    ),
  }),

  makeArticle({
    id: "depression-in-islam-and-counseling",
    title: "Depression in Islam: What the Quran and Sunnah Say, and When to Seek Counseling",
    description:
      "Depression in Islam is not a sign of weak faith. See what the Quran and hadith say about grief, how dua and treatment go together, and when to seek counseling.",
    date: "2027-01-09",
    image: "/services/islamic-councelling.jpg",
    category: "Mental Health, Islamic Counseling, Spiritual Wellness",
    keywords:
      "depression in islam, depression in islam hadith, depression in islamic perspective, depression in islam dua, islamic counselling online india, dua for anxiety and depression, sadness in islam, muslim therapist india",
    faqs: [
      {
        question: "What does Islam say about depression?",
        answer:
          "Islam treats sadness and grief as part of human life, felt even by prophets, and it treats illness as something to seek treatment for. Depression is not described as a sin or as proof of weak faith, and a Muslim may combine dua with professional help.",
      },
      {
        question: "Is depression a sign of weak iman?",
        answer:
          "No. The Quran describes Prophet Yaqub (peace be upon him) grieving until his eyes turned white (Quran 12:84) while he remained a prophet who trusted Allah. How low you feel is not a measure of your faith.",
      },
      {
        question: "Is there a hadith about depression in Islam?",
        answer:
          "The hadith do not use the modern word, but they speak of worry and grief. The Prophet ﷺ sought refuge with Allah from worry and grief (Sahih al-Bukhari 6369) and said that no sorrow or distress befalls a Muslim without Allah expiating some of his sins by it (Sahih al-Bukhari 5641).",
      },
      {
        question: "Which dua can I read for anxiety and depression?",
        answer:
          "The Prophet ﷺ used to say: O Allah, I seek refuge with You from worry and grief, from incapacity and laziness (Sahih al-Bukhari 6369). You can also ask in your own words. Dua goes alongside medical and professional help and does not replace it.",
      },
      {
        question: "Is Islamic counselling available online in India?",
        answer:
          "Yes. Najoomi offers private online sessions with faith-based therapists, so you can speak from home. Seeking help is in line with the Sunnah, since the Prophet ﷺ told people to make use of treatment (Sunan Abi Dawud 3855).",
      },
    ],
    contentBody: (
      <>
        <p>
          <strong>Depression in Islam</strong> is not treated as a sin or as proof of weak iman. The Quran records the deep grief of
          prophets, the Prophet ﷺ sought refuge with Allah from worry and grief, and he told people to seek treatment for illness.
          A Muslim who feels low for a long time can make dua and get professional help; the two belong together.
        </p>
        <p>
          <strong>Important:</strong> this article is general information, not a diagnosis or medical advice. If you are thinking
          about harming yourself or ending your life, please contact your local emergency services or a crisis helpline straight
          away. In India you can call the government&rsquo;s toll-free Tele-MANAS helpline on 14416.
        </p>

        <h2 className={h2}>What does the Quran say about sadness and grief?</h2>
        <p>
          The Quran does not hide the sorrow of the best of people. When Prophet Yaqub (peace be upon him) lost his son Yusuf,
          &ldquo;his eyes became white from grief&rdquo; (Quran 12:84). He said, &ldquo;I only complain of my suffering and my grief
          to Allah&rdquo; (Quran 12:86), and in the next verse he told his sons not to despair of relief from Allah (Quran 12:87).
          Maryam (peace be upon her), alone in the pain of childbirth, said she wished she had died before this and been forgotten
          (Quran 19:23). Allah says to the Prophet ﷺ, &ldquo;We already know that your breast is constrained by what they
          say&rdquo; (Quran 15:97).
        </p>
        <p>
          When his infant son Ibrahim was dying, the Prophet ﷺ wept and said that the eyes shed tears and the heart grieves, and we
          say only what pleases our Lord (Sahih al-Bukhari 1303). None of them was rebuked for what they felt. Grief and faith sat
          side by side.
        </p>

        <h2 className={h2}>Is feeling low a sign of weak iman?</h2>
        <p>
          No. The Prophet ﷺ used to ask Allah for refuge from worry and grief (Sahih al-Bukhari 6369), which shows these are real
          burdens that can reach anyone. He also said that no fatigue, illness, sorrow, sadness, hurt or distress befalls a Muslim,
          even the prick of a thorn, without Allah expiating some of his sins by it (Sahih al-Bukhari 5641). The Quran says Allah
          does not burden a soul beyond its capacity (Quran 2:286).
        </p>
        <p>
          Telling someone who is struggling to &ldquo;just pray more&rdquo; adds guilt to pain. Low mood can follow loss, long
          stress, poor sleep, physical illness or circumstances outside a person&rsquo;s control, and sometimes it has no clear
          cause at all.
        </p>

        <h2 className={h2}>What is the difference between sadness and clinical depression?</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th scope="col" className={th}>Aspect</th>
                <th scope="col" className={th}>Ordinary sadness</th>
                <th scope="col" className={th}>Signs that need an assessment</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={td}>Cause</td>
                <td className={td}>Usually follows a loss or disappointment</td>
                <td className={td}>May have no clear cause</td>
              </tr>
              <tr>
                <td className={td}>Duration</td>
                <td className={td}>Eases over days or weeks</td>
                <td className={td}>Low mood or loss of interest on most days for two weeks or more</td>
              </tr>
              <tr>
                <td className={td}>Daily life</td>
                <td className={td}>You still manage work, study and family</td>
                <td className={td}>Sleep, appetite, energy, concentration or daily tasks are affected</td>
              </tr>
              <tr>
                <td className={td}>Worship</td>
                <td className={td}>Salah and dua still bring some comfort</td>
                <td className={td}>You may feel numb or empty even in worship</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          This table is a guide to when to ask for help, not a way to diagnose yourself. Only a doctor or qualified mental health
          professional can assess depression.
        </p>

        <h2 className={h2}>Is seeking treatment part of the Sunnah?</h2>
        <p>
          Yes. The Prophet ﷺ said that there is no disease Allah has created without also creating its treatment (Sahih al-Bukhari
          5678). When some Bedouins asked whether they should use medical treatment, he told them to do so, because Allah has not
          made a disease without appointing a remedy for it, except old age (Sunan Abi Dawud 3855). When a man asked whether to tie
          his camel or leave it loose and rely on Allah, he replied, &ldquo;Tie it and rely upon Allah&rdquo; (Jami at-Tirmidhi
          2517).
        </p>
        <p>
          Seeing a doctor, psychiatrist or therapist is tying the camel. It does not contradict tawakkul. Whether medication is
          right for you is a decision to make with a doctor.
        </p>

        <h2 className={h2}>What can dua, salah and dhikr do, and what can they not do?</h2>
        <p>
          Allah says, &ldquo;By the remembrance of Allah hearts are assured&rdquo; (Quran 13:28), and tells believers to seek help
          through patience and prayer (Quran 2:153). Worship gives the day a shape, keeps hope alive and offers a place to pour
          out what you cannot say to anyone else, as Yaqub did. The Quran promises that with hardship comes ease (Quran 94:5-6).
          You can find authentic wordings on our pages for the{" "}
          <Link href="/resources/duas/dua-for-anxiety-and-stress" className={link}>dua for anxiety and stress</Link> and the{" "}
          <Link href="/resources/duas/dua-for-hardship" className={link}>dua for hardship</Link>.
        </p>
        <p>
          Worship is not a test that you fail if your mood does not lift, and it does not replace assessment and treatment when an
          illness is present. If you feel nothing in salah at the moment, hold on to what you can manage and seek help. Numbness is
          a symptom; it is not a sign that Allah has turned away from you.
        </p>

        <h2 className={h2}>What is Islamic counseling, and how is it different from general therapy?</h2>
        <p>
          Islamic counseling is talking support from a trained counselor or therapist who works within your faith. You do not have
          to explain or defend your beliefs. The therapist can draw on ideas such as tawakkul, sabr and shukr where they help, and
          will not suggest coping methods that go against your values. General therapy uses the same established counseling
          methods without the religious framework, and a good general therapist will also respect your faith.
        </p>
        <p>
          Islamic counseling is not a fatwa service or a lecture on praying more, and it does not replace a psychiatrist when
          medical assessment or medication is needed. If your unease is harder to name, our article on{" "}
          <Link href="/resources/why-do-i-feel-uneasy-even-when-everything-looks-fine" className={link}>
            feeling uneasy even when everything looks fine
          </Link>{" "}
          may help.
        </p>

        <h2 className={h2}>When should you seek help urgently?</h2>
        <ul className="list-disc ml-6">
          <li>You have thoughts of harming yourself, or feel that others would be better off without you.</li>
          <li>You have been unable to eat, sleep or get out of bed for several days.</li>
          <li>You are hearing or seeing things that others do not, or feel cut off from reality.</li>
          <li>You feel frightening sadness or detachment after childbirth.</li>
          <li>You are using alcohol, drugs or self-injury to cope.</li>
        </ul>
        <p>
          In any of these cases, contact emergency services, a crisis helpline (Tele-MANAS on 14416 in India) or the nearest
          hospital now, and tell someone you trust so that you are not alone. An online counseling appointment is not an emergency
          service.
        </p>

        <h2 className={h2}>When to speak to someone</h2>
        <p>
          If you have felt low for more than a couple of weeks, or it is affecting your work, your family or your worship, speak to
          a doctor or mental health professional. If you would prefer someone who understands your faith, Najoomi&rsquo;s{" "}
          <Link href="/services/islamic-counseling" className={link}>Islamic counseling</Link> service offers private online
          sessions, and you can read about our <Link href="/practitioners/therapists" className={link}>faith-based therapists</Link>{" "}
          before you book.
        </p>
      </>
    ),
  }),

  makeArticle({
    id: "ruqyah-shariah-meaning-and-method",
    title: "Ruqyah Shariah: Meaning, the Verses Recited and How to Do It Yourself",
    description:
      "Ruqyah shariah means seeking healing and protection by reciting the Quran and authentic duas. See its conditions, the verses recited and how to do it yourself.",
    date: "2027-01-16",
    image: "/services/ruqyah.jpg",
    category: "Ruqyah, Spiritual Healing, Quran",
    keywords:
      "ruqyah shariah, ruqyah meaning, ruqyah dua, ruqyah for evil eye, ruqyah centre near me, how to do ruqyah on yourself, ruqyah verses, ruqyah ki ayat",
    faqs: [
      {
        question: "What is the meaning of ruqyah?",
        answer:
          "Ruqyah means words recited over a person to seek healing or protection; in Urdu it is often called dam. Ruqyah shariah is the permitted form: reciting the Quran, the names of Allah and authentic duas, with the belief that only Allah heals.",
      },
      {
        question: "Which surahs and ayat are recited in ruqyah?",
        answer:
          "The most commonly recited are Surah al-Fatiha, Ayat al-Kursi (2:255), the last two verses of Surah al-Baqarah (2:285-286), and Surah al-Ikhlas, al-Falaq and an-Nas. Any part of the Quran may be recited; these are the ones reported in the hadith.",
      },
      {
        question: "Can I do ruqyah on myself at home?",
        answer:
          "Yes. The Prophet ﷺ recited Surah al-Falaq and an-Nas and blew over himself when he was ill (Sahih al-Bukhari 5016). You need no special permission, only correct recitation and trust in Allah.",
      },
      {
        question: "Which ruqyah dua is read for evil eye (nazar)?",
        answer:
          "The same recitations are used, especially Surah al-Falaq and an-Nas. The Prophet ﷺ used these two surahs to seek refuge from the jinn and the evil eye once they were revealed (Jami at-Tirmidhi 2058).",
      },
      {
        question: "Do I need a ruqyah centre near me?",
        answer:
          "No. Ruqyah can be done at home by yourself, or with a trustworthy reciter in person or over a call. If you do visit someone, make sure they recite only the Quran and known duas aloud, use no amulets, secret rituals or force, and never tell you to stop medical treatment.",
      },
    ],
    contentBody: (
      <>
        <p>
          <strong>Ruqyah shariah</strong>, often called <em>dam</em> in Urdu, means seeking healing and protection from Allah by
          reciting the Quran, His names and the supplications taught by the Prophet ﷺ over yourself or someone who is unwell. It is
          permitted when it contains no shirk, is in words that can be understood, and is done believing that only Allah heals. You
          can do it yourself at home, and it goes alongside medical care, not in place of it.
        </p>

        <h2 className={h2}>What does ruqyah mean?</h2>
        <p>
          <em>Ruqyah</em> (plural <em>ruqa</em>) is an Arabic word for words recited over a person for healing or protection. The
          Arabs used such recitations before Islam. When the Companion Awf ibn Malik asked about them, the Prophet ﷺ said: present
          your ruqyahs to me; there is no harm in ruqyah as long as it involves no shirk (Sunan Abi Dawud 3886). The word
          &ldquo;shariah&rdquo; is added to mark the kind that meets Islamic conditions, as distinct from spells and magic.
        </p>
        <p>
          The Quran describes itself as &ldquo;healing and mercy for the believers&rdquo; (Quran 17:82), and Prophet Ibrahim (peace
          be upon him) says, &ldquo;when I am ill, it is He who cures me&rdquo; (Quran 26:80).
        </p>

        <h2 className={h2}>What are the conditions of a permissible ruqyah?</h2>
        <p>Classical scholars summarise three conditions:</p>
        <ol className="list-decimal ml-6">
          <li>It uses the words of Allah, His names and attributes, or authentic supplications.</li>
          <li>It is in Arabic, or in words whose meaning is understood, with no unknown names, mutterings or symbols.</li>
          <li>The person believes that the ruqyah has no power of its own and that healing comes only from Allah.</li>
        </ol>
        <p>
          The Prophet ﷺ said that <em>ruqa</em> (spells), <em>tama&rsquo;im</em> (amulets) and <em>tiwalah</em> (love charms) are
          shirk (Sunan Abi Dawud 3883). Scholars explain that the spells meant here are those involving shirk, since he permitted
          ruqyah that is free of it.
        </p>

        <h2 className={h2}>Which surahs and verses are recited in ruqyah?</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th scope="col" className={th}>Recitation</th>
                <th scope="col" className={th}>What is reported</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={td}>Surah al-Fatiha</td>
                <td className={td}>
                  A Companion recited it over a man who had been stung, and the Prophet ﷺ approved, asking how he knew it was a
                  ruqyah (Sahih al-Bukhari 5736).
                </td>
              </tr>
              <tr>
                <td className={td}>Ayat al-Kursi (2:255)</td>
                <td className={td}>
                  The Prophet ﷺ confirmed that whoever recites it at bedtime has a guardian from Allah until morning (Sahih
                  al-Bukhari 2311).
                </td>
              </tr>
              <tr>
                <td className={td}>Last two verses of al-Baqarah (2:285-286)</td>
                <td className={td}>Whoever recites them at night, they are sufficient for him (Sahih al-Bukhari 5009).</td>
              </tr>
              <tr>
                <td className={td}>Al-Ikhlas, al-Falaq and an-Nas</td>
                <td className={td}>
                  The Prophet ﷺ recited them every night, blew into his hands and wiped over his body three times (Sahih
                  al-Bukhari 5017), and recited al-Falaq and an-Nas over himself when ill (Sahih al-Bukhari 5016).
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Any part of the Quran may be recited. Among the Prophetic supplications is: O Allah, Lord of the people, remove the
          trouble and heal, for You are the Healer; there is no healing but Yours, a healing that leaves no illness behind (Sahih
          al-Bukhari 5743). The Arabic for this ruqyah dua is on our{" "}
          <Link href="/resources/duas/dua-for-shifa-and-health" className={link}>dua for shifa and health</Link> page.
        </p>

        <h2 className={h2}>How do you do ruqyah on yourself?</h2>
        <ol className="list-decimal ml-6">
          <li>Make wudu, sit somewhere clean and quiet, and turn your heart to Allah, asking Him alone for healing.</li>
          <li>Recite Surah al-Fatiha.</li>
          <li>Recite Ayat al-Kursi and the last two verses of Surah al-Baqarah.</li>
          <li>Recite Surah al-Ikhlas, al-Falaq and an-Nas three times each.</li>
          <li>Blow lightly into your cupped hands and wipe them over your head, face and body.</li>
          <li>
            If you have pain in one place, put your right hand on it and say seven times: in the name of Allah, I seek refuge in
            the might and power of Allah from the evil of what I feel and what I fear (Sunan Ibn Majah 3522).
          </li>
          <li>Finish with dua in your own words.</li>
        </ol>
        <p>
          Recite aloud, calmly and with attention to the meaning. Many people repeat this in the morning, in the evening and before
          sleep, and a parent can recite the same over a child. Ruqyah is a form of dua, so there is no fixed number of days and no
          guaranteed result; Allah answers as He wills.
        </p>

        <h2 className={h2}>Is ruqyah used for nazar (the evil eye)?</h2>
        <p>
          Yes. The Prophet ﷺ said the effect of the evil eye is real (Sahih al-Bukhari 5740). He used to seek refuge from the jinn
          and the evil eye, and once Surah al-Falaq and an-Nas were revealed he held to them (Jami at-Tirmidhi 2058). Ruqyah for
          evil eye therefore uses the same recitations. Read more in our guide to{" "}
          <Link href="/resources/nazar-evil-eye-in-islam" className={link}>nazar in Islam</Link> and the{" "}
          <Link href="/resources/duas/dua-for-nazar-evil-eye" className={link}>dua for nazar</Link>. Not every setback is nazar or
          magic, so look for ordinary causes first.
        </p>

        <h2 className={h2}>What is ruqyah not?</h2>
        <ul className="list-disc ml-6">
          <li>
            <strong>Not an object.</strong> Ruqyah is recitation. Amulets with unknown writing, numbers or symbols are rejected by
            all scholars. Scholars differ about wearing a ta&rsquo;wiz that contains only Quranic verses; either way, it is not
            ruqyah.
          </li>
          <li>
            <strong>Not a secret ritual.</strong> Nothing should be whispered that you cannot hear and understand, and no one
            should ask for sacrifices or items to bury.
          </li>
          <li>
            <strong>Not payment for hidden work.</strong> The Companions accepted an agreed payment for reciting al-Fatiha and the
            Prophet ﷺ approved (Sahih al-Bukhari 5736), so a fair fee for someone&rsquo;s time is allowed. Large sums for rituals you are not
            allowed to see are a warning sign.
          </li>
          <li><strong>Not harm.</strong> Beating, choking, burning or frightening a person has no place in ruqyah.</li>
          <li>
            <strong>Not a replacement for medical care.</strong> The Prophet ﷺ said Allah created a treatment for every disease
            (Sahih al-Bukhari 5678). Take physical symptoms to a doctor and lasting distress to a mental health professional, and
            continue your recitation alongside.
          </li>
        </ul>

        <h2 className={h2}>How do you choose someone trustworthy for ruqyah?</h2>
        <p>
          Asking another person to recite is permitted: Jibril recited over the Prophet ﷺ when he was ill (Sunan Ibn Majah 3523).
          People often search for a &ldquo;ruqyah centre near me&rdquo;, but the place matters less than the person. Look for
          someone who:
        </p>
        <ul className="list-disc ml-6">
          <li>recites the Quran and known duas aloud, and explains what they are reciting;</li>
          <li>lets a family member be present;</li>
          <li>is open about any fee;</li>
          <li>does not claim to see the unseen or name who &ldquo;did&rdquo; something to you;</li>
          <li>never tells you to stop medical treatment or cut off relatives.</li>
        </ul>

        <h2 className={h2}>When to speak to someone</h2>
        <p>
          If you have been reciting for yourself and would like someone knowledgeable to recite with you or check that you are
          doing it correctly, Najoomi&rsquo;s{" "}
          <Link href="/services/ruqyah-and-spiritual-cleansing" className={link}>Ruqyah and spiritual cleansing</Link> service
          offers private sessions based on the Quran and authentic supplications. You can also read about our{" "}
          <Link href="/practitioners/najoomis" className={link}>spiritual guides</Link> before you book.
        </p>
      </>
    ),
  }),
];
