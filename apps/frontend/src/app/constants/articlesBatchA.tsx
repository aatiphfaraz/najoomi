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

export const articlesBatchA: Article[] = [
  makeArticle({
    id: "istikhara-ka-tarika",
    title: "Istikhara Ka Tarika: How to Pray Istikhara, the Dua and How to Understand the Answer",
    description:
      "Istikhara ka tarika in clear steps: two rak'at nafl, then the Istikhara dua from Sahih al-Bukhari. Its English meaning, how the answer comes and common myths.",
    date: "2026-12-26",
    image: "/services/istikhara.jpg",
    category: "Istikhara, Worship, Marriage",
    keywords:
      "istikhara ka tarika, istikhara ka tareeqa, istikhara karne ka tarika, istikhara ki dua, istikhara dua in english, istikhara meaning, istikhara ki namaz, istikhara ka tarika for marriage",
    faqs: [
      {
        question: "What is the Istikhara ka tarika (the method of praying Istikhara)?",
        answer:
          "Make wudu, pray two rak'at of nafl prayer and, after the salam, recite the Istikhara dua, naming your need at the words 'this matter'. Then carry on with the practical steps and trust Allah with the outcome. The method is taught in Sahih al-Bukhari 1166.",
      },
      {
        question: "What is the meaning of the Istikhara dua in English?",
        answer:
          "You ask Allah, who knows what you do not, to decree the matter for you, make it easy and bless it if it is good for your religion, your livelihood and your Hereafter. If it is harmful, you ask Him to turn it away from you, to decree what is good wherever it may be, and to make you content with it.",
      },
      {
        question: "Is it necessary to see a dream after Istikhara?",
        answer:
          "No. The hadith on Istikhara does not mention a dream, a colour or any sign. The answer usually shows in how the matter unfolds: it is made easy for you, or it is turned away.",
      },
      {
        question: "How do I do Istikhara for marriage?",
        answer:
          "There is no separate Istikhara ka tarika for marriage. Pray the same two rak'at and recite the same dua with the proposal in mind, after you have asked about the person's deen and character and consulted your family. A dream is not required here either.",
      },
      {
        question: "Can someone else do Istikhara for me?",
        answer:
          "Scholars differ. Many say you should pray it yourself, because the hadith addresses the person who has the need, while some jurists allowed praying it on behalf of another. Either way it is a dua and not a prediction, so no one can give you a guaranteed yes or no.",
      },
    ],
    contentBody: (
      <>
        <p>
          <strong>Istikhara ka tarika</strong> is simple: when you have to decide on a permissible matter, pray two rak&rsquo;at of
          nafl (voluntary) prayer and then recite the Istikhara dua taught by the Prophet ﷺ, with your need in mind. You do not have
          to see a dream. After that you go ahead with what looks best once you have taken advice, trusting Allah to make it easy if
          it is good for you and to turn it away if it is not.
        </p>

        <h2 className={h2}>What does Istikhara mean?</h2>
        <p>
          The word Istikhara means seeking what is good, that is, asking Allah to choose for you. Jabir ibn Abdullah (may Allah be
          pleased with him) narrates that the Prophet ﷺ used to teach his companions Istikhara in all matters, just as he taught them
          the surahs of the Quran (Sahih al-Bukhari 1166, also narrated at 6382 and 7390). So the Istikhara ki namaz is a Sunnah for
          every Muslim, not only for scholars or elders.
        </p>
        <p>
          At its heart, Istikhara is an admission that Allah knows and you do not. It is a request for guidance and ease, not a
          method for finding out the future.
        </p>

        <h2 className={h2}>When should you pray Istikhara?</h2>
        <ul className="list-disc ml-6">
          <li>
            <strong>For permissible choices where you are genuinely unsure:</strong> a rishta, a job offer, moving to another city,
            starting a business, a course of study or a large purchase.
          </li>
          <li>
            <strong>Not for matters that are already settled.</strong> You do not pray Istikhara about whether to pray Fajr, or
            whether to take something haram.
          </li>
          <li>
            <strong>After doing your homework.</strong> The Quran tells the Prophet ﷺ to &ldquo;consult them in the matter. And when
            you have decided, then rely upon Allah&rdquo; (Quran 3:159). Gather the facts, ask people who know, and then pray. The
            hadith itself speaks of a person who &ldquo;intends to do something&rdquo;.
          </li>
          <li>
            <strong>At any time when voluntary prayer is allowed.</strong> Avoid the disliked times: after Fajr until the sun has
            risen, when the sun is at its highest, and after Asr until sunset. Praying it at night before sleeping is common but
            not a condition.
          </li>
        </ul>

        <h2 className={h2}>How do you pray Istikhara? (Istikhara karne ka tarika)</h2>
        <ol className="list-decimal ml-6">
          <li><strong>Make wudu</strong> and intend two rak&rsquo;at of nafl prayer for Istikhara.</li>
          <li>
            <strong>Pray two rak&rsquo;at</strong> as you would any nafl prayer, with Surah al-Fatihah and another surah in each
            rak&rsquo;ah. The hadith asks only for two rak&rsquo;at other than the obligatory prayer and does not fix any surah. Some
            scholars recommend Surah al-Kafirun in the first rak&rsquo;ah and Surah al-Ikhlas in the second; any surah is valid.
          </li>
          <li>
            <strong>Recite the Istikhara dua after the salam,</strong> from a page if you have not memorised it.
          </li>
          <li>
            <strong>Name your need.</strong> When you reach the words for &ldquo;this matter&rdquo;, say or think of the actual
            decision. The hadith ends by saying that the person should mention his need.
          </li>
          <li><strong>Then act.</strong> Carry on with the practical steps and leave the result to Allah.</li>
        </ol>
        <p>
          If you are unable to pray, for example during menstruation, scholars say you may make the dua on its own.
        </p>

        <h2 className={h2}>What is the meaning of the Istikhara dua in English?</h2>
        <p>
          The Istikhara ki dua begins with the words <em>Allahumma inni astakhiruka bi-ilmika</em>. Its meaning, as translated in
          Sahih al-Bukhari 1166 and 7390, is:
        </p>
        <p>
          <em>
            &ldquo;O Allah, I ask guidance from Your knowledge and power from Your might, and I ask for Your great blessings. You are
            capable and I am not. You know and I do not, and You know the unseen. O Allah, if You know that this matter is good for
            my religion, my subsistence and my Hereafter, then ordain it for me, make it easy for me and bless me in it. And if You
            know that this matter is harmful to me in my religion, my subsistence and my Hereafter, then keep it away from me and
            keep me away from it. And ordain for me whatever is good, wherever it may be, and make me satisfied with it.&rdquo;
          </em>
        </p>
        <p>
          Notice that you are not asking for a sign but for three things: that the good be decreed and made easy, that the harmful be
          turned away, and that your heart be content with the result.
        </p>

        <h2 className={h2}>Do you need to see a dream after Istikhara?</h2>
        <p>
          No. The hadith mentions the prayer, the dua and naming your need. It says nothing about dreams, colours or signs. Several
          popular ideas have no basis in it:
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th scope="col" className={th}>Common belief</th>
                <th scope="col" className={th}>What the hadith shows</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={td}>You must see a dream, and green or white means yes while red or black means no.</td>
                <td className={td}>No dream or colour is mentioned. A dream may mean nothing, so do not decide on a dream alone.</td>
              </tr>
              <tr>
                <td className={td}>You must sleep straight afterwards without speaking to anyone.</td>
                <td className={td}>This is not part of the method taught in the hadith.</td>
              </tr>
              <tr>
                <td className={td}>Someone can &ldquo;take out&rdquo; your Istikhara and tell you yes or no.</td>
                <td className={td}>Istikhara is a dua, not a reading of the unseen. Only Allah knows the future.</td>
              </tr>
              <tr>
                <td className={td}>It replaces thinking and asking advice.</td>
                <td className={td}>It comes alongside consultation and effort, not instead of them.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className={h2}>How does the answer to Istikhara usually come?</h2>
        <p>
          Mostly through what happens next. If the matter moves forward smoothly and the doors open, that fits the words &ldquo;make
          it easy for me&rdquo;. If obstacles keep appearing, the other side withdraws or the option simply falls away, that fits
          &ldquo;keep it away from me and keep me away from it&rdquo;.
        </p>
        <p>
          Some scholars also give weight to the heart settling towards one option. Others caution against relying on feelings, which
          may only be your earlier preference, and advise going ahead with what seems soundest and watching how events unfold.
        </p>
        <p>
          If nothing is clear, many scholars allow repeating the prayer, and the hadith does not fix a number of days. An outcome you did not want is not a failed Istikhara: the Quran reminds us that we may dislike a
          thing that is good for us and love a thing that is bad for us (Quran 2:216).
        </p>

        <h2 className={h2}>How do you do Istikhara for marriage?</h2>
        <p>
          There is no separate Istikhara ka tarika for marriage. It is the same two rak&rsquo;at and the same dua, with the proposal
          in mind. What changes is the homework around it:
        </p>
        <ul className="list-disc ml-6">
          <li>Ask about the person&rsquo;s deen, character, work and family through people who actually know them.</li>
          <li>Talk honestly about expectations: where you will live, money, in-laws, studies and career.</li>
          <li>Involve your wali and elders, and pray once there is a specific proposal to decide on.</li>
          <li>
            Do not use Istikhara to pressure anyone. &ldquo;My Istikhara came positive&rdquo; does not bind the other family.
          </li>
        </ul>
        <p>
          If you would like help thinking a proposal through, see our{" "}
          <Link href="/services/marriage-and-relationship-guidance" className={link}>marriage and relationship guidance</Link>, and
          keep reciting the{" "}
          <Link href="/resources/duas/dua-for-marriage-and-good-spouse" className={link}>dua for marriage and a good spouse</Link>.
        </p>

        <h2 className={h2}>Can someone else pray Istikhara for you?</h2>
        <p>
          There is a difference of opinion. The hadith addresses the person who has the need, so many scholars say you should pray it
          yourself and that this is the form the Prophet ﷺ taught. Some jurists allowed one person to pray Istikhara on behalf of
          another, as a way of benefiting a fellow Muslim. A parent or guardian who shares in a decision, such as a child&rsquo;s
          marriage, can in any case pray about their own part in it.
        </p>
        <p>
          Neither view treats another person&rsquo;s Istikhara as a verdict on your future. Be careful of anyone who offers a quick
          yes or no for payment.
        </p>

        <h2 className={h2}>When to speak to someone</h2>
        <p>
          If you have prayed and consulted and still feel stuck, or the decision is weighing heavily on you, it can help to talk it
          through. Najoomi&rsquo;s{" "}
          <Link href="/services/istikhara-guidance" className={link}>Istikhara guidance</Link> pairs you with a guide who can check
          that you are praying it correctly and help you weigh the decision. They cannot tell you the outcome, and no one can. You can
          also browse our <Link href="/practitioners" className={link}>practitioners</Link>, or read the{" "}
          <Link href="/resources/duas/dua-for-hardship" className={link}>dua for hardship</Link> if the waiting itself has become
          difficult.
        </p>
      </>
    ),
  }),

  makeArticle({
    id: "nazar-evil-eye-in-islam",
    title: "Nazar (Evil Eye) in Islam: Signs, Protection and the Sunnah Cure",
    description:
      "Is nazar real in Islam? What the hadith says about the evil eye, why nazar lagne ke lakshan are not proof, how to protect your family and the Sunnah cure.",
    date: "2026-12-26",
    image: "/resources/nazar-evil-eye-in-islam.jpg",
    category: "Evil Eye, Ruqyah, Dua",
    keywords:
      "nazar lagne ke lakshan, nazar lagne ki nishaniyan in islam, nazar kaise utare, nazar utarne ki dua, nazar lagne se kaise bache, nazar ki dua for baby, dua for evil eye protection, evil eye in islam",
    faqs: [
      {
        question: "Nazar lagne ke lakshan kya hain (what are the signs of nazar)?",
        answer:
          "People commonly mention sudden tiredness, headaches, loss of appetite, a baby crying without stopping, or a setback soon after praise. None of these is proof, because they overlap with ordinary illness and stress. See a doctor and keep up your adhkar together.",
      },
      {
        question: "Nazar kaise utare? How is nazar removed in Islam?",
        answer:
          "Through ruqyah: reciting Surah al-Fatihah, Surah al-Falaq, Surah an-Nas and the Prophet's duas over the person, as he ﷺ instructed ruqyah for the evil eye (Sahih al-Bukhari 5738). If the person whose look caused it is known, they can be asked to make wudu and the water is poured over the one affected (Sunan Ibn Majah 3509).",
      },
      {
        question: "Nazar lagne se kaise bache? Which dua protects from the evil eye?",
        answer:
          "Recite Surah al-Ikhlas, Surah al-Falaq and Surah an-Nas three times every morning and evening (Jami at-Tirmidhi 3575). The Prophet's refuge dua in Sahih al-Bukhari 3371 asks for protection in Allah's perfect words from every devil, every poisonous creature and every envious eye.",
      },
      {
        question: "What is the nazar ki dua for a baby?",
        answer:
          "Recite over your child the refuge dua the Prophet ﷺ used for al-Hasan and al-Husayn (Sahih al-Bukhari 3371), along with the three Quls morning and evening. If a baby is feverish, unwell or not feeding, see a doctor as well.",
      },
      {
        question: "Is a black thread, nazar battu or nimbu mirchi allowed for nazar?",
        answer:
          "These have no basis in the Sunnah and Muslims are advised to avoid them. Protection is sought from Allah through the Quran and adhkar, not from objects. Scholars differ about taweez that contain only Quranic verses, and many advise leaving those too.",
      },
    ],
    contentBody: (
      <>
        <p>
          <strong>Nazar</strong> (the evil eye, called <em>al-ayn</em> in Arabic and nazar-e-bad in Urdu) is harm that reaches a
          person through an envious or admiring look, by the permission of Allah. It is affirmed in authentic hadith: the Prophet ﷺ
          said that the effect of the evil eye is a fact (Sahih al-Bukhari 5740). The commonly listed nazar lagne ke lakshan are not
          proof on their own, and the Sunnah answer is daily adhkar, the Quran and ruqyah, not amulets, threads or totke.
        </p>

        <h2 className={h2}>What is nazar, and is the evil eye real in Islam?</h2>
        <p>
          Yes, it is real. Along with the hadith above, Aishah (may Allah be pleased with her) narrates that the Prophet ﷺ said,
          &ldquo;Seek refuge with Allah, for the evil eye is real&rdquo; (Sunan Ibn Majah 3508). The Quran also teaches us to seek
          refuge &ldquo;from the evil of an envier when he envies&rdquo; (Quran 113:5).
        </p>
        <p>
          Nazar does not only come from enemies. Sahl ibn Hunayf collapsed after a fellow companion, Amir ibn Rabi&rsquo;ah, admired
          his skin. The Prophet ﷺ said that when someone sees something he likes, he should pray for blessing for the other person
          (Sunan Ibn Majah 3509). So an admiring look from someone with no ill will can also be involved.
        </p>
        <p>
          Two things keep this belief balanced: nothing harms anyone except by the will of Allah, and not every difficulty is nazar.
        </p>

        <h2 className={h2}>What are the signs of nazar (nazar lagne ke lakshan), and are they proof?</h2>
        <p>
          People who search for nazar lagne ki nishaniyan usually describe sudden tiredness or heaviness, headaches, loss of
          appetite, a baby who will not stop crying or refuses to feed, or a setback that comes soon after praise. No authentic text
          gives a checklist of symptoms, and every item on these lists has ordinary explanations as well.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th scope="col" className={th}>What people notice</th>
                <th scope="col" className={th}>Ordinary causes to check first</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={td}>Constant tiredness, body ache, headaches</td>
                <td className={td}>Poor sleep, infection, anaemia, thyroid problems, dehydration</td>
              </tr>
              <tr>
                <td className={td}>A baby crying non-stop or refusing feeds</td>
                <td className={td}>Hunger, colic, teething, fever, an ear infection</td>
              </tr>
              <tr>
                <td className={td}>Low mood, irritability, loss of interest</td>
                <td className={td}>Stress, anxiety, depression, burnout</td>
              </tr>
              <tr>
                <td className={td}>A sudden dip in business or studies</td>
                <td className={td}>Workload, planning, market conditions</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          So treat these as a reason to do two things together: see a doctor, especially for a child with fever or poor feeding, and
          keep up your adhkar. The Prophet ﷺ said there is no disease that Allah has created without also creating its treatment
          (Sahih al-Bukhari 5678). Avoid naming a relative or neighbour as the cause on suspicion. It cannot be proven, and it breaks
          families.
        </p>

        <h2 className={h2}>How can you protect yourself and your children? (Nazar lagne se kaise bache)</h2>
        <ol className="list-decimal ml-6">
          <li>
            <strong>Recite the three Quls morning and evening.</strong> The Prophet ﷺ taught reciting Surah al-Ikhlas, Surah al-Falaq
            and Surah an-Nas three times in the evening and in the morning, saying they will suffice you against everything (Jami
            at-Tirmidhi 3575). This is the core of the morning and evening adhkar.
          </li>
          <li>
            <strong>Hold on to Surah al-Falaq and Surah an-Nas.</strong> The Prophet ﷺ used to seek refuge from the jinn and the evil
            eye until these two surahs were revealed. After that he used them and left other wordings (Jami at-Tirmidhi 2058).
          </li>
          <li>
            <strong>Recite them before sleeping.</strong> Every night he ﷺ would recite the three Quls, blow into his cupped hands
            and wipe over his body, three times (Sahih al-Bukhari 5017). Parents can do the same for young children.
          </li>
          <li>
            <strong>Say &ldquo;MashaAllah, Barakallahu&rdquo; when you admire something.</strong> The instruction in the hadith is
            to pray for blessing (Sunan Ibn Majah 3509), for example &ldquo;Barakallahu feek&rdquo;. Many scholars add
            &ldquo;MashaAllah, la quwwata illa billah&rdquo;, drawing on Quran 18:39.
          </li>
          <li>
            <strong>Use the Prophet&rsquo;s refuge dua for children.</strong> He ﷺ used to seek refuge for al-Hasan and al-Husayn,
            and said that Ibrahim (peace be upon him) did so for Isma&rsquo;il and Ishaq, with words meaning: I seek refuge in
            Allah&rsquo;s perfect words from every devil, every poisonous creature and every harmful, envious eye (Sahih al-Bukhari
            3371). This is the best-known nazar ki dua for a baby; the Arabic is on our{" "}
            <Link href="/resources/duas/dua-for-nazar-evil-eye" className={link}>dua for nazar</Link> page.
          </li>
        </ol>
        <p>
          It is also sensible not to display every blessing to everyone, without becoming fearful or suspicious of people.
        </p>

        <h2 className={h2}>How is nazar removed? (Nazar kaise utare)</h2>
        <p>
          The Sunnah cure is ruqyah. The Prophet ﷺ instructed ruqyah for the evil eye (Sahih al-Bukhari 5738), and on seeing a girl
          affected by it he said she should be treated with ruqyah (Sahih al-Bukhari 5739). In practice this means reciting over
          yourself or your child: Surah al-Fatihah, which he ﷺ approved as a ruqyah (Sahih al-Bukhari 5736), and Surah al-Falaq and
          Surah an-Nas, which he recited and blew over his own body during his final illness (Sahih al-Bukhari 5735). Add the dua he
          used for the sick, asking the Lord of mankind to remove the harm and to heal, for He is the Healer (Sahih al-Bukhari 5743).
        </p>
        <p>
          Where the person whose look caused it is known, there is a second Sunnah. In the story of Sahl, the Prophet ﷺ told Amir to
          perform ablution and the water was poured over Sahl (Sunan Ibn Majah 3509; see also Sunan Abi Dawud 3880). This is asked for
          gently and only when there is a clear reason, never as an accusation.
        </p>
        <p>
          None of this is a guaranteed formula. Healing comes from Allah, and recitation goes alongside medical treatment, not in
          place of it.
        </p>

        <h2 className={h2}>What is ruqyah?</h2>
        <p>
          Ruqyah is reciting the Quran and the authentic duas over a person, asking Allah for healing and protection. The Prophet ﷺ
          said there is no harm in ruqyah as long as it involves no shirk (Sunan Abi Dawud 3886). Scholars summarise the conditions
          as three: it uses the words of Allah, His names or known duas; its wording is understood; and you believe the cure comes
          from Allah alone. You can do it yourself, and that is best.
        </p>

        <h2 className={h2}>What should you avoid?</h2>
        <ul className="list-disc ml-6">
          <li>
            <strong>Black threads, nazar battu, evil-eye beads and lemon-and-chilli (nimbu mirchi) strings.</strong> They have no
            basis in the Sunnah, and relying on an object for protection is the opposite of relying on Allah.
          </li>
          <li>
            <strong>Amulets with unknown writing, numbers or symbols.</strong> Ibn Mas&rsquo;ud narrates that the Prophet ﷺ said
            spells, charms and love-potions are shirk (Sunan Abi Dawud 3883); scholars explain that the spells meant here are those
            involving shirk, since sound ruqyah is approved. Scholars differ about amulets (taweez) containing only Quranic verses.
            Many advise leaving them too and reciting instead, which is what the Prophet ﷺ did.
          </li>
          <li>
            <strong>Totke</strong> such as circling chillies, salt or an egg around a child and then burning or throwing them away.
          </li>
          <li>
            <strong>People who claim to remove nazar by unknown means:</strong> asking for your mother&rsquo;s name, writing things
            you cannot read, demanding animals or objects, claiming to know the unseen, or naming who &ldquo;did&rdquo; it.
          </li>
          <li>
            <strong>Paying for a &ldquo;guaranteed&rdquo; cure.</strong> No one can guarantee what only Allah gives.
          </li>
        </ul>

        <h2 className={h2}>When to speak to someone</h2>
        <p>
          See a doctor first for any physical or mental health symptom that persists. If you would like help with recitation, or you
          are unsure whether something you were told to do is sound, Najoomi&rsquo;s{" "}
          <Link href="/services/ruqyah-and-spiritual-cleansing" className={link}>ruqyah and spiritual cleansing</Link> service
          connects you with guides who use only the Quran and authentic duas. You can also read the{" "}
          <Link href="/resources/duas/dua-for-shifa-and-health" className={link}>dua for shifa and health</Link>, or choose a guide
          from our <Link href="/practitioners/najoomis" className={link}>Najoomis</Link>.
        </p>
      </>
    ),
  }),
];
