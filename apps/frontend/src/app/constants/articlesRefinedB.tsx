import React from "react";
import Link from "next/link";
import WhenLive from "../components/WhenLive";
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

export const articlesRefinedB: Article[] = [
  makeArticle({
    id: "power-of-niyyah-intention",
    title: "Niyyah (Intention) in Everyday Life: Meaning, Hadith and How to Make Niyat",
    description:
      "Niyyah meaning in Islam: what niyat is, the hadith that actions are by intentions, how to make niyyah for namaz and roza, and a simple daily practice.",
    date: "May 15, 2025",
    image: "/resources/power-of-niyyah-intention.png",
    category: "Worship, Spiritual Wellness, Islamic Living",
    keywords:
      "niyyah meaning, niyat in islam, niyat kya hai, actions are judged by intentions hadith, how to make niyyah, namaz ki niyat, roze ki niyat, intention in islam",
    faqs: [
      {
        question: "Niyat kya hai? What is the meaning of niyyah in Islam?",
        answer:
          "Niyyah, or niyat, means intention: the resolve of the heart to do an act, and to do it for the sake of Allah. It separates worship from habit and one act of worship from another. It is made in the heart, not by reciting a formula.",
      },
      {
        question: "Which hadith says actions are judged by intentions?",
        answer:
          "It is the first hadith of Sahih al-Bukhari, narrated by Umar ibn al-Khattab. The Prophet ﷺ said that the reward of deeds depends upon the intentions and that every person will get what he intended (Sahih al-Bukhari 1).",
      },
      {
        question: "Namaz ki niyat zaban se karna zaroori hai? Do I have to say it aloud?",
        answer:
          "No. Knowing in your heart which prayer you are offering is the niyyah, and the prayer is valid without any spoken words. Scholars differ on whether saying it quietly is recommended: many allow or recommend it as an aid to focus, while others hold it is better left.",
      },
      {
        question: "How do I make niyyah for fasting (roze ki niyat)?",
        answer:
          "Decide in your heart that you will fast; waking for sehri with that purpose is itself the intention. The Prophet ﷺ said that whoever does not decide to fast before Fajr has no fast (Sunan Abi Dawud 2454), and scholars differ on how late the intention may be made for Ramadan and for voluntary fasts.",
      },
      {
        question: "Do I get reward if I intended a good deed but could not do it?",
        answer:
          "Yes. The Prophet ﷺ related from his Lord that whoever intends a good deed and does not do it has a full good deed written for him (Sahih al-Bukhari 6491). A sincere intention is never wasted, so keep making good intentions even when your circumstances are limited.",
      },
    ],
    contentBody: (
      <>
        <p>
          <strong>Niyyah</strong> (also written niyat) means intention: the decision of the heart to do something, and to do it
          for the sake of Allah. It is made in the heart, not on the tongue, and it is what separates an act of worship from a
          habit. The Prophet ﷺ said that the reward of deeds depends upon the intentions, and that every person will get what
          he intended (Sahih al-Bukhari 1).
        </p>

        <h2 className={h2}>Niyat kya hai? What does niyyah mean in Islam?</h2>
        <p>
          The Arabic word niyyah means to aim at something or to resolve to do it. In Islamic teaching it does two jobs. First,
          it tells one act apart from another: a bath taken to cool down from the ghusl that purifies, a day without food from
          a fast, the two sunnah rak&rsquo;at of Fajr from the two fard. Second, it settles who the act is for. The Quran says
          that people were commanded only to worship Allah, being sincere to Him in religion (Quran 98:5).
        </p>
        <h2 className={h2}>What is the hadith &ldquo;actions are judged by intentions&rdquo;?</h2>
        <p>
          It is the opening hadith of Sahih al-Bukhari. Umar ibn al-Khattab (may Allah be pleased with him) said he heard the
          Messenger of Allah ﷺ say that the reward of deeds depends upon the intentions, and that every person will get the
          reward according to what he intended. The Prophet ﷺ then gave the example of hijrah: whoever emigrated for worldly
          benefit or to marry a woman, his emigration was for what he emigrated for (Sahih al-Bukhari 1). A fuller wording adds
          that whoever emigrated for Allah and His Messenger, his emigration was for Allah and His Messenger (Sahih al-Bukhari
          54).
        </p>
        <p>
          The journey was the same for everyone; what each person received from it was not. Another narration says that Allah
          does not look at your forms or your wealth, but at your deeds and your hearts (Sunan Ibn Majah 4143).
        </p>

        <h2 className={h2}>How does intention turn everyday acts into worship?</h2>
        <p>
          The Quran teaches the believer to say: my prayer, my rites of sacrifice, my living and my dying are for Allah, Lord
          of the worlds (Quran 6:162). &ldquo;My living&rdquo; includes the ordinary parts of a day. The Prophet ﷺ said that
          when a man spends on his family seeking reward from Allah, it counts as charity for him (Sahih al-Bukhari 55), and
          that you are rewarded for whatever you spend for Allah&rsquo;s sake, even the morsel you put in your wife&rsquo;s
          mouth (Sahih al-Bukhari 56).
        </p>
        <ul className="list-disc ml-6">
          <li><strong>Work:</strong> to earn a halal income and provide for the people who depend on you.</li>
          <li><strong>Cooking and housework:</strong> to feed and care for the family Allah has placed in your care.</li>
          <li><strong>Eating and sleeping:</strong> to have the strength for worship and for your responsibilities.</li>
          <li><strong>Studying:</strong> to benefit others with what you learn.</li>
          <li><strong>Visiting parents or a sick relative:</strong> to keep family ties for the sake of Allah.</li>
        </ul>
        <p>
          There is one limit. Intention raises the value of a permissible act; it does not make a forbidden act acceptable. A
          good motive does not turn haram income or a hurtful word into worship.
        </p>

        <h2 className={h2}>Namaz ki niyat: do you have to say it aloud?</h2>
        <p>
          No. For salah, the niyyah is to know in your heart, as you say the opening takbir, which prayer you are offering and
          that you are offering it for Allah. Saying it aloud is not required, and the prayer is valid without a spoken word of
          intention. There is no fixed Arabic or Urdu formula that must be recited.
        </p>
        <p>
          Scholars differ on whether verbalising it is recommended. Many jurists, including in the Hanafi and Shafi&rsquo;i
          schools, regard saying it quietly as recommended or acceptable because it helps the heart to focus. Others hold that
          it is better left, on the grounds that no spoken wording of intention is reported from the Prophet ﷺ. Both agree that
          the heart is what counts: if the tongue slips and names the wrong prayer, the intention of the heart stands.
        </p>

        <h2 className={h2}>Roze ki niyat: how is the intention for fasting made?</h2>
        <p>
          A fast also needs an intention. The Prophet ﷺ said that whoever does not decide to fast before Fajr has no fast
          (Sunan Abi Dawud 2454; Jami at-Tirmidhi 730). In practice, getting up for sehri, or going to bed knowing that you
          will fast tomorrow, is the intention. The wordings printed on Ramadan timetables are not a condition of the fast.
        </p>
        <p>
          Scholars differ on the details. The majority require the intention for an obligatory fast to be made during the
          night, while the Hanafi school allows the intention for a Ramadan fast to be made until a little before midday. For
          a voluntary fast, most scholars allow the intention during the day if you have not eaten since dawn, because Aisha
          (may Allah be pleased with her) reported that the Prophet ﷺ would ask whether there was food in the house and, when
          told there was none, say, &ldquo;I am fasting&rdquo; (Sunan Abi Dawud 2455). Follow the view you have been taught,
          or ask a scholar you trust.
        </p>

        <h2 className={h2}>How do you renew your intention?</h2>
        <p>
          Intentions drift. You begin a course to benefit people and end up chasing the certificate. Renewing your niyyah
          simply means pausing to ask who this is for and turning it back to Allah. You can do that before an act, in the
          middle of it and after it.
        </p>
        <p>
          Allah is generous with intentions. In a hadith the Prophet ﷺ related from his Lord, whoever intends a good deed and
          does not do it has a full good deed written for him (Sahih al-Bukhari 6491). Whoever goes to bed intending to get up
          and pray at night, and is then overcome by sleep, has what he intended recorded for him (Sunan an-Nasa&rsquo;i 1787).
          <WhenLive from="2027-01-02">
            Our guide to <Link href="/resources/tahajjud-namaz-ka-tarika" className={link}>Tahajjud ki namaz</Link> explains
            that prayer step by step.
          </WhenLive>
        </p>

        <h2 className={h2}>What are the common mistakes with niyyah?</h2>
        <ul className="list-disc ml-6">
          <li>
            <strong>Showing off (riya).</strong> The Prophet ﷺ warned that whoever does good so that people will hear of it
            or see it, Allah will expose his real intention (Sahih al-Bukhari 6499). He described making your prayer look good
            because someone is watching as hidden shirk (Sunan Ibn Majah 4204). Keeping some deeds private helps, and so does
            asking forgiveness when you notice it; our{" "}
            <Link href="/resources/duas/dua-for-forgiveness" className={link}>dua for forgiveness</Link> page gives authentic
            wordings.
          </li>
          <li>
            <strong>Perfectionism and waswasa.</strong> Repeating the niyyah of wudu or salah again and again, or waiting for
            a perfectly pure heart before doing any good, is not piety. The Prophet ﷺ said that the religion is easy and that
            whoever overburdens himself in it will not be able to continue (Sahih al-Bukhari 39).
          </li>
        </ul>

        <h2 className={h2}>How to make niyyah part of your day: a simple practice</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th scope="col" className={th}>When</th>
                <th scope="col" className={th}>What to do</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className={td}>On waking</td><td className={td}>Intend to spend the day in what pleases Allah, and ask Him for help.</td></tr>
              <tr><td className={td}>Before work or study</td><td className={td}>Intend halal earning, providing for your family and benefiting others.</td></tr>
              <tr><td className={td}>Before each salah</td><td className={td}>Pause for one breath and know which prayer you are about to offer.</td></tr>
              <tr><td className={td}>Before helping or giving</td><td className={td}>Remind yourself that it is for Allah, whether or not anyone thanks you.</td></tr>
              <tr><td className={td}>Before sleep</td><td className={td}>Look back over the day, ask forgiveness, and intend to rise for Fajr or Tahajjud.</td></tr>
            </tbody>
          </table>
        </div>

        <h2 className={h2}>When to speak to someone</h2>
        <p>
          If you feel that your worship has become mechanical and you want help rebuilding sincerity and routine, a{" "}
          <Link href="/services/spiritual-guidance" className={link}>spiritual guidance</Link> session is a private place to
          ask. If you would like authentic supplications suited to what you are going through, see our{" "}
          <Link href="/services/personalised-dua-and-quranic-healing" className={link}>personalised dua and Quranic healing</Link>{" "}
          service. If doubts about your intention make you repeat wudu or salah until it causes real distress, speak to a
          scholar and also to a qualified mental health professional, because persistent intrusive doubts can need treatment
          as well as reassurance.
        </p>
      </>
    ),
  }),

  makeArticle({
    id: "nikah-compatibility-ilm-e-adad",
    title: "Compatibility in Nikah and Ilm-e-Adad: What Name Numbers Can and Cannot Tell You",
    description:
      "Nikah compatibility in Islam rests on deen, character, consultation and Istikhara. See where Ilm-e-Adad for marriage fits, how it is done and its limits.",
    date: "2025-05-15",
    image: "/resources/nikah-compatibility-ilm-e-adad.jpg",
    category: "Marriage, Ilm-e-Adad, Nikah",
    keywords:
      "ilm e adad for marriage, name compatibility for marriage in islam, adad se rishta, marriage compatibility by name islam, nikah compatibility, ilm ul adad marriage, how to choose a spouse in islam, istikhara for marriage",
    faqs: [
      {
        question: "Is Ilm-e-Adad for marriage allowed in Islam?",
        answer:
          "The Abjad numerals are simply a traditional way of writing numbers with letters. Scholars differ on using name numbers as a prompt for reflection, and many discourage it. They agree that claiming to know the unseen, or predicting whether a marriage will succeed, is not allowed.",
      },
      {
        question: "Can name compatibility tell me whether my marriage will be successful?",
        answer:
          "No. Only Allah knows the unseen (Quran 27:65), and no number or calculator can tell you how a marriage will turn out. What a marriage becomes depends on the deen, character and effort of the two people, and on what Allah has decreed.",
      },
      {
        question: "Adad se rishta kaise dekha jata hai?",
        answer:
          "Traditionally both names are written in Arabic or Urdu script, each letter is given its Abjad value, and the totals, often with the mothers' names added, are reduced and compared. It is a South Asian custom, not a method taught in the Quran or Sunnah, and its result is not a ruling.",
      },
      {
        question: "What does Islam say to look for when choosing a spouse?",
        answer:
          "The Prophet ﷺ said a woman is married for her wealth, her family status, her beauty and her religion, and told us to choose the religious one (Sahih al-Bukhari 5090). He also told guardians to accept a suitor whose religion and character please them (Jami at-Tirmidhi 1084).",
      },
      {
        question: "Agar adad nahi milte to kya rishta mana kar dein? Should we refuse if the numbers do not match?",
        answer:
          "Numbers are not a valid reason on their own to refuse a person of good deen and character, and a good match in numbers is not a reason to ignore real concerns. Decide by asking about the person, consulting your family, praying Istikhara and making sure both sides freely consent.",
      },
    ],
    contentBody: (
      <>
        <p>
          In Islam, compatibility in nikah is judged first by deen and character, and the decision is reached through
          consultation (mashwara), Istikhara and the free consent of both people. <strong>Ilm-e-Adad for marriage</strong>,
          which compares the Abjad numbers of two names, is a South Asian custom and not a teaching of the Quran or Sunnah. At
          most it is a prompt for reflection. It cannot tell you whether a marriage will succeed, because only Allah knows the
          unseen (Quran 27:65).
        </p>

        <h2 className={h2}>What does Islam ask you to look at when choosing a spouse?</h2>
        <p>
          The Quran describes what marriage is for: Allah created spouses for you so that you may find tranquility in them, and
          He placed affection and mercy between you (Quran 30:21). The guidance on choosing a spouse follows from that purpose.
        </p>
        <ul className="list-disc ml-6">
          <li>
            <strong>Deen.</strong> The Prophet ﷺ said that a woman is married for four things: her wealth, her family status,
            her beauty and her religion, and he told us to choose the religious one (Sahih al-Bukhari 5090).
          </li>
          <li>
            <strong>Character.</strong> He told guardians that when someone whose religion and character they are pleased with
            proposes, they should marry their ward to him (Jami at-Tirmidhi 1084).
          </li>
          <li>
            <strong>Seeing and meeting.</strong> When al-Mughirah ibn Shu&rsquo;bah proposed to a woman, the Prophet ﷺ told him
            to look at her, because that was more likely to make things good between the two of them (Jami at-Tirmidhi 1087).
          </li>
          <li>
            <strong>Consent.</strong> A woman is not to be given in marriage without being consulted and giving her permission
            (Sahih al-Bukhari 5136). When a woman complained that her father had married her to someone against her wishes, the
            Prophet ﷺ declared that marriage invalid (Sahih al-Bukhari 5138).
          </li>
        </ul>
        <p>
          Jurists discuss suitability between spouses under the heading of <em>kafa&rsquo;ah</em>. All of them count religious
          commitment, and they differ on how much weight family background, means and occupation should carry. The matching of
          name numbers is not one of the criteria they list.
        </p>

        <h2 className={h2}>Where do mashwara and Istikhara fit in?</h2>
        <p>
          The Quran tells the Prophet ﷺ to consult his companions and, once he has decided, to rely upon Allah (Quran 3:159),
          and it praises believers who settle their affairs by consultation (Quran 42:38). For a rishta, consultation means
          asking people who actually know the person: how they treat their parents, how they handle anger and money, and
          whether they pray.
        </p>
        <p>
          Then pray Istikhara. Jabir ibn Abdullah (may Allah be pleased with him) said that the Prophet ﷺ taught Istikhara for
          every matter, just as he taught a surah of the Quran: two rak&rsquo;at of voluntary prayer followed by a dua asking
          Allah for what is good (Sahih al-Bukhari 1166). It is a prayer for guidance, not a request for a dream or a sign.
          Our guide to <Link href="/resources/istikhara-ka-tarika" className={link}>Istikhara ka tareeqa</Link> explains the
          method, and you can keep asking with the{" "}
          <Link href="/resources/duas/dua-for-marriage-and-good-spouse" className={link}>dua for marriage and a good spouse</Link>.
        </p>

        <h2 className={h2}>What is Ilm-e-Adad, and is adad se rishta dekhna part of Islam?</h2>
        <p>
          Ilm-e-Adad means &ldquo;the knowledge of numbers&rdquo;. It rests on the Abjad system, in which each of the 28 Arabic
          letters has a fixed value from 1 to 1000. This was a traditional way of writing numbers, and Muslim writers used it
          for centuries to record dates. In itself it is neutral.
        </p>
        <p>
          Using those values to compare the names of a prospective bride and groom is a custom that grew up in the
          subcontinent. It is not found in the Quran or the Sunnah as a criterion for marriage. Scholars differ on the
          practice, and many discourage it. What they agree on is that claiming knowledge of the unseen, or predicting that a
          marriage will or will not succeed, is not allowed. The Quran says that no soul knows what it will earn tomorrow
          (Quran 31:34).
        </p>
        <p>
          For that reason Najoomi presents an <Link href="/services/ilm-e-adad" className={link}>Ilm-e-Adad reading</Link> only
          as a structured way to reflect, alongside dua, Istikhara and effort. It never tells you what will happen.
        </p>

        <h2 className={h2}>How is name compatibility for marriage traditionally worked out?</h2>
        <ol className="list-decimal ml-6">
          <li>Each name is written in Arabic or Urdu script, exactly as it is spelled.</li>
          <li>Every letter is given its Abjad value and the values are added. The total is that name&rsquo;s Adad.</li>
          <li>Often the mother&rsquo;s name is worked out in the same way and added to each person&rsquo;s total.</li>
          <li>The digits of each total are added until a single root number from 1 to 9 remains.</li>
          <li>The two results are placed side by side and the practitioner comments on how they are traditionally said to relate.</li>
        </ol>
        <p>
          Our free <Link href="/tools/ilm-ul-adad-calculator" className={link}>Ilm ul Adad calculator</Link> does the arithmetic
          and shows the full Abjad table. A name typed in English gives only an approximation, because English spelling cannot
          show every Arabic letter. Practitioners also do not all follow one method, which is a reminder that this is custom
          and not revealed knowledge.
        </p>

        <h2 className={h2}>What can name numbers not tell you?</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th scope="col" className={th}>The question</th>
                <th scope="col" className={th}>Where the answer comes from</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className={td}>Will this marriage last?</td><td className={td}>No one can know. The future belongs to Allah alone.</td></tr>
              <tr><td className={td}>Is this person of good character?</td><td className={td}>Asking people who know them, meeting them and watching how they behave.</td></tr>
              <tr><td className={td}>Will we suit each other day to day?</td><td className={td}>Honest conversations about expectations before the nikah.</td></tr>
              <tr><td className={td}>Should I say yes?</td><td className={td}>Consultation, Istikhara and your own free consent.</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          Numbers that &ldquo;do not match&rdquo; are not a sound reason on their own to turn away a person of good deen and
          character, and numbers that match are not a reason to overlook a real concern.
        </p>

        <h2 className={h2}>What should the couple and their families discuss before nikah?</h2>
        <ul className="list-disc ml-6">
          <li><strong>Deen:</strong> salah, halal income, and how each of you hopes to practise and to raise children.</li>
          <li><strong>Home:</strong> a joint family or a separate home, which city, and any plans to move.</li>
          <li><strong>Money:</strong> income, debts, the mahr, household expenses, and the wife&rsquo;s work and earnings.</li>
          <li><strong>Education and work:</strong> what each person plans, and what each expects of the other.</li>
          <li><strong>Health:</strong> any physical or mental health condition the other person has a right to know about.</li>
          <li><strong>Family:</strong> the role of in-laws, and any earlier marriage or dependants.</li>
          <li><strong>Disagreement:</strong> how each of you behaves when angry, and who you would turn to for help.</li>
        </ul>
        <p>
          These conversations do far more for a marriage than any calculation. The Quran instructs husbands to live with their
          wives in kindness (Quran 4:19), and the Prophet ﷺ said that the best of you is the one who is best to his wives (Jami
          at-Tirmidhi 3895).
        </p>

        <h2 className={h2}>When to speak to someone</h2>
        <p>
          Seek guidance if the two families cannot agree, if you feel pressured into a proposal or out of one, if you have
          doubts you cannot put into words, or if a relative is insisting on a decision because of numbers alone. Najoomi&rsquo;s{" "}
          <Link href="/services/marriage-and-relationship-guidance" className={link}>marriage and relationship guidance</Link>{" "}
          sessions are a private place to talk a proposal through with an experienced guide. No guide can promise how a
          marriage will turn out; the choice stays with you, your family and your dua.
        </p>
      </>
    ),
  }),
];
