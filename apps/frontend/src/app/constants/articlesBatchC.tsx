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

export const articlesBatchC: Article[] = [
  makeArticle({
    id: "kaamo-mein-rukawat",
    title: "Kaam Mein Rukawat: What to Do When Work and Rizq Stay Stuck for Years",
    description:
      "Kaam mein rukawat aur rizq ki tangi: what the Quran and Sunnah say about delay, what to do in worship and in practice, and how to treat bandish claims.",
    date: "2026-12-26",
    image: "/services/spritual-guidance.jpg",
    category: "Rizq, Tawakkul, Spiritual Wellness",
    keywords:
      "kaam me rukawat, kaam me rukawat kyu aati hai, kaam me rukawat aaye to kya kare, kaam me rukawat ki dua, rizq me rukawat, rizq ki bandish, rizq ki bandish ki alamat, job nahi mil rahi kya kare, karobar me barkat, rizq in islam",
    faqs: [
      {
        question: "Kaam me rukawat kyu aati hai?",
        answer:
          "Most delays have ordinary causes: a weak job market, missing skills, thin margins, debt, poor health or plain bad timing. In Islam a delay is also a test, and the Quran says believers will be tested with loss of wealth (Quran 2:155). A long delay does not prove that Allah is angry with you or that someone has done magic on you.",
      },
      {
        question: "Kaam me rukawat aaye to kya kare?",
        answer:
          "Do two things together. Turn to Allah with istighfar, the five prayers, dua and some regular sadaqah, and make sure your income is halal. Then look at the practical side honestly: write down what you have tried, ask someone experienced to review it, and change one thing at a time.",
      },
      {
        question: "Kaam me rukawat ki dua kaun si hai?",
        answer:
          "No authentic dua is named for 'rukawat' as such. The Prophet ﷺ used to ask Allah for refuge from worry, helplessness, laziness and the burden of debt (Sahih al-Bukhari 6369), and he taught a dua asking to be sufficed with halal income (Jami at-Tirmidhi 3563). You can also ask in your own words.",
      },
      {
        question: "Rizq ki bandish ki alamat kya hain? Can someone tie my rizq?",
        answer:
          "There is no reliable list of signs. Magic and the evil eye are real in Islamic teaching, but they harm no one except by Allah's permission (Quran 2:102), and no amil can see who did what. Losses, delays and failed plans usually have causes you can find and work on. Keep up your daily adhkar and do not pay anyone to 'open' a bandish.",
      },
      {
        question: "Is it weak faith to feel hopeless after years without work?",
        answer:
          "No. Long unemployment or repeated loss wears people down, and feeling low is a human response to it. If the low mood, poor sleep or hopelessness has lasted more than a couple of weeks, speak to a counselor or a doctor. Getting help is part of taking the means.",
      },
    ],
    contentBody: (
      <>
        <p>
          If your work, income or plans have been stuck for years, Islam does not send you looking for whoever
          &ldquo;tied&rdquo; your rizq. It asks for two things at once: keep turning to Allah with istighfar, salah, dua and
          sadaqah, and keep looking honestly at the practical causes you can change. A long spell of{" "}
          <strong>kaam mein rukawat</strong> is not proof of magic, and it is not proof that Allah is displeased with you.
        </p>

        <h2 className={h2}>Kaam mein rukawat kyu aati hai? What Islam says about delay</h2>
        <p>
          Start with what is settled. Allah has taken on the provision of every living creature (Quran 11:6). The Prophet ﷺ
          said that a person&rsquo;s livelihood is written while they are still in the womb (Sahih al-Bukhari 3208), and that
          no soul will die until it has received all of its provision, even if it is slow in coming, so we should fear Allah
          and seek our living in a good, lawful way (Sunan Ibn Majah 2144). Slow is the word to hold on to. Late rizq is
          still your rizq.
        </p>
        <p>
          The Quran is also plain that hardship is part of a believer&rsquo;s life. &ldquo;We will surely test you with
          something of fear and hunger and a loss of wealth and lives and fruits, but give good tidings to the patient&rdquo;
          (Quran 2:155). The Prophet ﷺ said that no tiredness, illness, worry or grief touches a Muslim, not even the prick
          of a thorn, without Allah wiping away some of their sins through it (Sahih al-Bukhari 5641). So a hard few years
          can sit alongside Allah&rsquo;s care for you. The same surah that promises ease says it twice: with hardship comes
          ease (Quran 94:5-6).
        </p>

        <h2 className={h2}>Does tawakkul mean waiting for things to open?</h2>
        <p>
          No. The Prophet ﷺ said that if we relied on Allah as He deserves, He would provide for us as He provides for the
          birds, which leave in the morning hungry and return full (Jami at-Tirmidhi 2344). The birds leave the nest. When a
          man asked whether he should tie his camel or leave it loose and trust Allah, the answer was to tie it and trust
          Allah (Jami at-Tirmidhi 2517).
        </p>
        <p>
          The Quran tells us to spread out in the land after the prayer and seek Allah&rsquo;s bounty (Quran 62:10). The
          Prophet ﷺ said nobody eats better food than what they earn with their own hands (Sahih al-Bukhari 2072). One hadith
          reads almost like advice written for a person who feels stuck: be keen on what benefits you, ask Allah for help, do
          not give up, and when something goes wrong do not keep saying &ldquo;if only I had done this or that&rdquo;, because
          &ldquo;if only&rdquo; opens the door to Shaytan (Sahih Muslim 2664).
        </p>

        <h2 className={h2}>What should you do on the spiritual side?</h2>
        <ul className="list-disc ml-6">
          <li>
            <strong>Istighfar, every day.</strong> Prophet Nuh (peace be upon him) told his people to ask their Lord for
            forgiveness, and that He would send them rain and give them increase in wealth and children (Quran 71:10-12).
          </li>
          <li>
            <strong>Check that your income is halal.</strong> Whoever is mindful of Allah, He makes a way out for them and
            provides from where they do not expect (Quran 65:2-3). The Prophet ﷺ described a traveller raising his hands and
            calling &ldquo;O Lord, O Lord&rdquo; while his food, drink and clothing were from haram, and asked how such a dua
            could be answered (Sahih Muslim 1015). Interest, cheating in weights or bills, and unpaid dues are worth fixing
            first.
          </li>
          <li>
            <strong>Guard the five prayers and ask in dua.</strong> The last part of the night is a good time; see our guide
            to <Link href="/resources/tahajjud-namaz-ka-tarika" className={link}>Tahajjud</Link>. For wording, use the{" "}
            <Link href="/resources/duas/dua-for-rizq-and-job" className={link}>dua for rizq and a job</Link>, the{" "}
            <Link href="/resources/duas/dua-for-hardship" className={link}>dua for hardship</Link> and, if you owe money, the{" "}
            <Link href="/resources/duas/dua-for-debt" className={link}>dua for relief from debt</Link>.
          </li>
          <li>
            <strong>Give something, even when it is tight.</strong> Charity does not reduce wealth (Sahih Muslim 2588), and
            each day an angel asks Allah to give more to the one who spends (Sahih al-Bukhari 1442).
          </li>
          <li>
            <strong>Mend family ties.</strong> Whoever wants their provision expanded should keep good relations with their
            relatives (Sahih al-Bukhari 2067).
          </li>
        </ul>
        <p>
          None of this is a formula with a date attached. The Prophet ﷺ said a dua is answered as long as the person does not
          become impatient and say, &ldquo;I asked and it was not granted&rdquo; (Sahih al-Bukhari 6340). He also said that
          Allah either gives the person what they asked for or turns away from them a harm of the same size (Jami
          at-Tirmidhi 3573). Be wary of any wazifa that promises results in a fixed number of days.
        </p>

        <h2 className={h2}>What practical causes should you check honestly?</h2>
        <p>
          Allah does not change the condition of a people until they change what is in themselves (Quran 13:11). Sit down
          with a notebook, or with one person who will be straight with you, and go through the questions that fit your
          case.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th scope="col" className={th}>What keeps happening</th>
                <th scope="col" className={th}>What to look at</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={td}>You apply and hear nothing</td>
                <td className={td}>
                  Your CV, the kind of roles you apply for, and whether your skills match what is being hired now. Ask
                  someone working in that field to read your CV.
                </td>
              </tr>
              <tr>
                <td className={td}>You get interviews but no offer</td>
                <td className={td}>
                  Practise answers aloud with a friend. After a rejection, ask politely for feedback. Some people will
                  tell you.
                </td>
              </tr>
              <tr>
                <td className={td}>The business earns less every month</td>
                <td className={td}>
                  Write down three months of real numbers: sales, margin, rent, goods given on credit and money still
                  owed to you. Look at what nearby competitors changed.
                </td>
              </tr>
              <tr>
                <td className={td}>Money comes in but never stays</td>
                <td className={td}>
                  Debts, interest, and spending nobody tracks. A simple monthly budget shows where it goes.
                </td>
              </tr>
              <tr>
                <td className={td}>You start many things and finish none</td>
                <td className={td}>
                  Choose one thing for six months. Consult two people who know the work, pray{" "}
                  <Link href="/resources/istikhara-ka-tarika" className={link}>Istikhara</Link>, and then stay with the
                  decision.
                </td>
              </tr>
              <tr>
                <td className={td}>You are always tired, low or unable to focus</td>
                <td className={td}>
                  Sleep, health and mood. See a doctor for a check-up, and a counselor if the heaviness does not lift.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          This kind of audit is not a lack of faith. It is the tying of the camel. Often the answer is dull: the field has
          changed, the location is wrong, or a skill needs six months of work.
        </p>

        <h2 className={h2}>Has someone tied my rizq? How to treat bandish claims</h2>
        <p>
          It is common to be told by an amil that a relative has done <strong>rizq ki bandish</strong> on you. Treat
          that claim with caution. Magic and the evil eye are real in
          Islamic teaching, but the Quran says of those who practise magic that they harm no one through it except by
          Allah&rsquo;s permission (Quran 2:102). The Prophet ﷺ told Ibn Abbas that if all of creation gathered to harm
          him, they could not harm him with anything except what Allah had written (Jami at-Tirmidhi 2516).
        </p>
        <p>
          Nobody can see who &ldquo;did&rdquo; something to you. Knowledge of the unseen belongs to Allah alone (Quran
          27:65), and the Prophet ﷺ warned that the prayers of a person who goes to a fortune-teller and asks him about
          something are not accepted for forty nights (Sahih Muslim 2230). When a family asked Darul Uloom Deoband whether
          they should have a bandish done to fix their business and their troubles, the answer was not to contact any amil
          for it, because such people take a lot of money and the problem remains, and to turn to dua instead (Fatwa
          1566/92/TB=1430).
        </p>
        <p>Walk away from anyone who:</p>
        <ul className="list-disc ml-6">
          <li>names a relative, neighbour or in-law as the person behind your losses;</li>
          <li>asks for your mother&rsquo;s name and then describes your enemies;</li>
          <li>wants payment to &ldquo;open&rdquo; or &ldquo;cut&rdquo; a bandish, or sells a taweez for it;</li>
          <li>promises a result by a certain date.</li>
        </ul>
        <p>
          These claims cost more than money. They break families over an accusation nobody can check, and they pull your
          attention away from causes you could have fixed. If you are still worried about nazar or sihr, the protection the
          Sunnah teaches is free: the morning and evening adhkar, Ayat al-Kursi, and Surah al-Falaq and Surah an-Nas. Our
          article on <Link href="/resources/nazar-evil-eye-in-islam" className={link}>nazar in Islam</Link> covers this in
          detail.
        </p>

        <h2 className={h2}>When should you talk to a counselor?</h2>
        <p>
          Years of rejection or loss change how a person thinks. You stop applying because you expect a no. You avoid
          relatives because of the question they will ask. Sleep goes, temper shortens, and prayer starts to feel like one
          more thing you are failing at. That is not weak iman. It is what long stress does, and it is treatable.
        </p>
        <p>
          Speak to a counselor or doctor if low mood, hopelessness, panic or sleeplessness has lasted more than two weeks,
          or if it is affecting your marriage or your children. If you ever have thoughts of ending your life, get help the
          same day: tell someone close to you and contact a doctor. In India you can call the government&rsquo;s free
          Tele-MANAS mental health line on 14416 at any hour.
        </p>

        <h2 className={h2}>How Najoomi can help</h2>
        <p>
          If the weight of being stuck is affecting your mind or your home, you can book a private session with one of the{" "}
          <Link href="/practitioners/therapists" className={link}>counselors on Najoomi</Link>, who work with stress, low
          mood and family strain from a faith-aware point of view. If you want help choosing authentic duas for your
          situation, our{" "}
          <Link href="/services/personalised-dua-and-quranic-healing" className={link}>personalised dua and Quranic healing</Link>{" "}
          service does that. Nobody here will tell you who is to blame or when things will open. That knowledge is with
          Allah, and the effort and the asking are yours.
        </p>
      </>
    ),
  }),

  makeArticle({
    id: "what-ilm-e-ramal-can-and-cannot-answer",
    title: "Ilm-e-Ramal in Islam: What a Ramal Reading Can and Cannot Answer",
    description:
      "Ilm-e-Ramal kya hai, where it comes from, what Islam says about it, and why no reading can give the date of a marriage, a job or anything else in the future.",
    date: "2026-12-26",
    image: "/services/ilm-e-ramal.jpg",
    category: "Ilm-e-Ramal, Islamic Beliefs, Guidance",
    keywords:
      "ilm e ramal, ilm e ramal kya hai, ilm e ramal in islam, ramal in islam, ilm e ramal in english, is ilm e ramal allowed in islam, faal nikalna in islam, fortune telling in islam, meri shadi kab hogi, islamic geomancy",
    faqs: [
      {
        question: "Ilm e Ramal kya hai?",
        answer:
          "Ilm-e-Ramal is an old practice, known in English as geomancy, in which rows of dots are marked at random and counted to form figures. There are sixteen possible figures, and a practitioner reads them according to traditional meanings. The word raml is Arabic for sand, where the dots were first drawn.",
      },
      {
        question: "Is Ilm-e-Ramal allowed in Islam?",
        answer:
          "Most scholars do not allow it as a way of finding out hidden things or the future. Imam an-Nawawi explained the hadith about a prophet who drew lines (Sahih Muslim 537) to mean that it is not permitted for us, because nobody can know that their lines match that prophet's. All scholars agree that claiming to know the unseen is forbidden.",
      },
      {
        question: "Meri shadi kab hogi? Can Ramal tell me when I will get married?",
        answer:
          "No. Nobody can give you that date, by Ramal, by date of birth or by any other method. The Quran says no soul knows what it will earn tomorrow (Quran 31:34). What you can do is make dua, widen the search, consult your family and pray Istikhara when a proposal comes.",
      },
      {
        question: "Did a prophet practise Ramal?",
        answer:
          "The Prophet ﷺ said that one of the earlier prophets used to draw lines (Sahih Muslim 537). He did not name that prophet or describe the method. Books of Ramal attribute the art to Prophet Idris or Prophet Daniyal (peace be upon them), but there is no reliable chain for those claims.",
      },
      {
        question: "What is the difference between Ramal and Istikhara?",
        answer:
          "Istikhara is a prayer the Prophet ﷺ taught: two rak'at followed by a dua asking Allah to bring what is good and remove what is not (Sahih al-Bukhari 1166). It is worship and it is addressed to Allah. Ramal is a human craft with no basis in the Quran or Sunnah, and it cannot replace Istikhara.",
      },
    ],
    contentBody: (
      <>
        <p>
          A Ramal reading cannot tell you the date of your marriage, when a job will come, where gold prices are heading or
          what the next five years hold. No person and no method can, because knowledge of the unseen belongs to Allah
          alone (Quran 27:65). <strong>Ilm-e-Ramal</strong> is an old practice of reading sixteen figures made of dots, and
          most scholars do not allow it as a way of telling the future. The most it can honestly be is a structured
          conversation about a decision, kept beside Istikhara, mashwara and your own effort, never above them.
        </p>

        <h2 className={h2}>Ilm e Ramal kya hai?</h2>
        <p>
          <em>Raml</em> is the Arabic word for sand. In the original method a person made rows of marks in sand without
          counting them, then counted each row. An odd row was recorded as one dot and an even row as two. Four rows stacked
          together make one figure, and since each row can be one dot or two, there are sixteen possible figures. Each has a
          name and a set of traditional meanings.
        </p>
        <p>
          A full reading starts with four figures produced this way. Twelve more are worked out from them by fixed rules of
          addition, and the practitioner then reads the whole chart of sixteen against the question that was asked. Today
          most practitioners use pen and paper or special dice in place of sand. In English the practice is called
          geomancy.
        </p>

        <h2 className={h2}>Where does Ilm-e-Ramal come from?</h2>
        <p>
          Historians trace it to the Arabic-speaking world. It was well established in North Africa, Egypt and Syria by the
          twelfth century, and the early manuals are linked to a North African writer known as al-Zanati. From there it
          travelled east into Persia and India, where it became part of the work of many hakims and amils, and west into
          Europe through Latin translations.
        </p>
        <p>
          Books of Ramal usually say the art was taught to Prophet Idris or Prophet Daniyal (peace be upon them). These
          stories belong to the craft&rsquo;s own tradition. They do not come with a chain of narration that scholars of
          hadith accept, so they cannot be used as proof that the practice is revealed knowledge.
        </p>

        <h2 className={h2}>What do the Quran and Sunnah say about knowing the future?</h2>
        <p>
          The Quran leaves no room on this. &ldquo;With Him are the keys of the unseen; none knows them except Him&rdquo;
          (Quran 6:59). No soul knows what it will earn tomorrow, and no soul knows in what land it will die (Quran 31:34).
          Even the Prophet ﷺ was told to say that if he knew the unseen he would have gathered much good and no harm would
          have touched him (Quran 7:188).
        </p>
        <p>
          The Sunnah is just as firm about people who claim otherwise. The Prophet ﷺ said that whoever goes to a
          fortune-teller and asks him about something, his prayer is not accepted for forty nights (Sahih Muslim 2230), and
          that whoever goes to a soothsayer and believes what he says has nothing to do with what was revealed to Muhammad ﷺ
          (Sunan Abi Dawud 3904). When people pointed out that soothsayers are sometimes right, he said they are nothing,
          and that one true word gets mixed with a hundred lies (Sahih al-Bukhari 5762). The Quran also lists divining
          arrows, which the Arabs used for making decisions, among the works of Shaytan (Quran 5:90).
        </p>

        <h2 className={h2}>What about the hadith of the prophet who drew lines?</h2>
        <p>
          This is the report people cite in favour of Ramal, so it deserves a careful look. Mu&rsquo;awiyah ibn al-Hakam
          said to the Prophet ﷺ that some of his people used to draw lines. The Prophet ﷺ replied that one of the prophets
          used to draw lines, and whoever&rsquo;s line agrees with his, that is acceptable (Sahih Muslim 537). In the same
          conversation he told Mu&rsquo;awiyah not to go to soothsayers.
        </p>
        <p>
          Imam an-Nawawi, in his commentary on Sahih Muslim, says scholars differed about the meaning and that the correct
          reading is this: drawing lines would be lawful for someone whose lines matched that prophet&rsquo;s, but we have
          no way of knowing with certainty that they match, so it is not lawful for us. He adds that the Prophet ﷺ worded
          it this way, in place of a flat &ldquo;it is haram&rdquo;, out of respect for the earlier prophet. An-Nawawi
          also says that the hadith refers to Ilm-e-Ramal. Al-Khattabi and many later scholars explained the hadith along
          the same lines, and Hanafi jurists such as Ibn Abidin count the sand-reader among the kinds of soothsayer when he
          claims to tell hidden things.
        </p>
        <p>
          It is fair to say that scholars have not all spoken with one voice. In Persia and the subcontinent some scholars
          and Sufi circles tolerated Ramal and similar arts as conjecture, a hint at most. But even they did not allow
          anyone to treat a reading as certain, or to announce what will happen. Where the scholars agree is the part that
          matters for you: nobody may claim knowledge of the unseen, and nobody should build a decision on such a claim.
        </p>

        <h2 className={h2}>What can a Ramal reading not answer?</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th scope="col" className={th}>The question</th>
                <th scope="col" className={th}>The honest answer</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={td}>When will I get married? Will this person marry me?</td>
                <td className={td}>
                  Nobody knows. Make dua, ask people who know the family, involve your elders and pray Istikhara over a
                  real proposal.
                </td>
              </tr>
              <tr>
                <td className={td}>When will I get a job, or go abroad?</td>
                <td className={td}>
                  No date can be given. See our guide on{" "}
                  <Link href="/resources/kaamo-mein-rukawat" className={link}>what to do when work stays stuck</Link>.
                </td>
              </tr>
              <tr>
                <td className={td}>Will gold, property or shares go up?</td>
                <td className={td}>
                  Markets cannot be read from dots. Decide from your own means and from advice you can check.
                </td>
              </tr>
              <tr>
                <td className={td}>What will my next five years be like?</td>
                <td className={td}>No soul knows what it will earn tomorrow (Quran 31:34).</td>
              </tr>
              <tr>
                <td className={td}>Who did magic on me? Is my husband seeing someone?</td>
                <td className={td}>
                  A reading cannot name a person or uncover a secret, and an accusation made on this basis is a wrong
                  against that person. Read{" "}
                  <Link href="/resources/jadu-jinn-or-illness" className={link}>jadu, jinn or illness: how to tell</Link>.
                </td>
              </tr>
              <tr>
                <td className={td}>What is wrong with my health?</td>
                <td className={td}>That is a question for a doctor.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className={h2}>So what can a Ramal session reasonably be?</h2>
        <p>
          People rarely come with a question about dots. They come with a decision they cannot make, or a worry they have
          carried alone for months. A session with an experienced, God-fearing guide can help with that part. You say the
          problem out loud. You are asked questions you had been avoiding. You hear which of your options an older person
          with a good deal of experience finds sensible, and you are reminded of the duas and the steps that are in your
          hands.
        </p>
        <p>
          Take that for what it is: one person&rsquo;s reflection, which may be wrong. It does not bind you, and it is not
          news from the unseen. If a practitioner, on Najoomi or anywhere else, gives you a date, names a culprit,
          guarantees an outcome or asks for more money to change your fate, stop there.
        </p>

        <h2 className={h2}>What does Islam give you for a decision instead?</h2>
        <ul className="list-disc ml-6">
          <li>
            <strong>Mashwara.</strong> The Quran told the Prophet ﷺ to consult his companions and then, once he had decided,
            to rely on Allah (Quran 3:159). Ask people who know the matter and who want good for you.
          </li>
          <li>
            <strong>Istikhara.</strong> The Prophet ﷺ taught it for every matter (Sahih al-Bukhari 1166). It is a prayer,
            and the answer is in how the matter unfolds, not in a dream or a sign. Our guide to{" "}
            <Link href="/resources/istikhara-ka-tarika" className={link}>Istikhara ka tarika</Link> explains the method.
          </li>
          <li>
            <strong>Effort, then tawakkul.</strong> Do what is in your control and leave the result with Allah. Whoever
            relies on Allah, He is enough for them (Quran 65:3).
          </li>
        </ul>
        <p>
          If numbers are what drew you here, our article on{" "}
          <Link href="/resources/nikah-compatibility-ilm-e-adad" className={link}>what name numbers can and cannot tell you</Link>{" "}
          applies the same test to Ilm-e-Adad.
        </p>

        <h2 className={h2}>If you still want to speak to someone</h2>
        <p>
          Najoomi offers <Link href="/services/ilm-e-ramal" className={link}>Ilm-e-Ramal sessions</Link> as a traditional
          practice for reflecting on a decision, not as fortune-telling, and this article is the standard we ask you to hold
          any session to. Many readers will be better served by{" "}
          <Link href="/services/istikhara-guidance" className={link}>Istikhara guidance</Link> for a decision, or by a{" "}
          <Link href="/practitioners/therapists" className={link}>counselor</Link> when the real weight is anxiety about
          the future. If you are unsure whether Ramal is right for you at all, ask a scholar you trust and follow the
          answer that leaves your heart at ease.
        </p>
      </>
    ),
  }),

  makeArticle({
    id: "how-online-islamic-counseling-works",
    title: "Online Islamic Counseling: How a Session Works and What to Expect",
    description:
      "How online Islamic counseling works on Najoomi: choosing a counselor, booking, fees, the video call, privacy, and what happens in a first session.",
    date: "2026-12-26",
    image: "/services/islamic-councelling.jpg",
    category: "Islamic Counseling, Mental Health, Therapy",
    keywords:
      "online islamic counselling, islamic counselling online india, what is islamic counselling, muslim therapist india, muslim therapist online, islamic therapist online, is therapy haram in islam, first counselling session what to expect, counsellor vs psychologist vs psychiatrist",
    faqs: [
      {
        question: "How does an online counseling session on Najoomi work?",
        answer:
          "You choose a counselor from the therapists page, pick a date and time, enter your name, email and phone number, and pay online. A confirmation email then arrives with a Google Meet link and the session time in Indian Standard Time. At that time you open the link and the session begins.",
      },
      {
        question: "What is Islamic counselling? How is it different from ordinary therapy?",
        answer:
          "The methods are the same ones used in ordinary counseling, such as listening, talking through patterns of thought, and approaches like CBT. The difference is that the counselor understands and respects your faith, so prayer, tawakkul, family duties and guilt can be discussed without you having to explain or defend them.",
      },
      {
        question: "Is therapy haram in Islam?",
        answer:
          "No. The Prophet ﷺ said Allah has not sent down a disease without also sending down its cure (Sahih al-Bukhari 5678), and scholars treat counseling and psychiatric treatment as lawful means, like any other medical care. It becomes a problem only if a particular method involves something forbidden.",
      },
      {
        question: "How long is a session and what does it cost?",
        answer:
          "Counseling sessions on Najoomi are listed as 45 minutes. Each counselor sets a fee, which is shown on their profile and again before you pay, along with a platform fee of Rs 10. Check the profile for the current fee, because prices and offers change.",
      },
      {
        question: "Should I see a counselor or a psychiatrist?",
        answer:
          "A counselor or psychologist helps through talking and structured exercises. A psychiatrist is a medical doctor who can diagnose and prescribe medicine. For severe depression, thoughts of suicide, hearing voices or symptoms that stop you functioning, see a psychiatrist; counseling can run alongside.",
      },
      {
        question: "Will what I say stay private?",
        answer:
          "Najoomi describes its counseling as confidential, sessions are one to one, and the privacy policy says personal data is not sold or rented to third parties. If you have a specific concern, such as who else can see your booking details, ask before your session through the contact page.",
      },
    ],
    contentBody: (
      <>
        <p>
          An <strong>online Islamic counseling</strong> session on Najoomi is a private, one-to-one video call with a
          trained counselor who shares or understands your faith. You pick a counselor, choose a time slot and pay online,
          and a Google Meet link reaches you by email. The rest of this page goes through each step, explains who does what
          in mental health care, and says plainly when an online session is not enough.
        </p>

        <h2 className={h2}>How does booking work, step by step?</h2>
        <ol className="list-decimal ml-6">
          <li>
            <strong>Choose a counselor.</strong> The{" "}
            <Link href="/practitioners/therapists" className={link}>therapists page</Link> lists each counselor with their
            experience, the areas they work in (for example anxiety, depression, family or relationship problems), the
            session length and the fee.
          </li>
          <li>
            <strong>Pick a date and a time.</strong> The booking page shows the days and slots that counselor has open.
          </li>
          <li>
            <strong>Enter your details.</strong> You are asked for your name, email address and phone number. Use an email
            you check, because the session link is sent there.
          </li>
          <li>
            <strong>Pay online.</strong> Payment goes through Cashfree, a payment gateway. The summary shows the session fee
            and a platform fee of Rs 10 before you confirm. Najoomi does not store your card or bank details.
          </li>
          <li>
            <strong>Get your confirmation.</strong> Once the payment is confirmed you receive an email with the date, the
            start and end time in Indian Standard Time, and a button to join on Google Meet. The counselor receives the same
            details.
          </li>
          <li>
            <strong>Join the call.</strong> Open the link a few minutes early on a phone or laptop.
          </li>
        </ol>
        <p>
          The terms of the site ask that you be 18 or older, or have a parent&rsquo;s consent. If the confirmation email does
          not arrive, check your spam folder and then write to us through the{" "}
          <Link href="/contact" className={link}>contact page</Link>.
        </p>

        <h2 className={h2}>How long is a session and what does it cost?</h2>
        <p>
          Counseling sessions are listed as 45 minutes. Sessions with Najoomi&rsquo;s spiritual guides are shorter, usually 15
          minutes, and are a different kind of conversation. Each counselor sets a fee and it is shown on their profile. When
          this article was written, counseling sessions were listed at roughly Rs 400 to Rs 600 plus the Rs 10 platform fee,
          but offers change, so go by what the profile shows on the day you book.
        </p>

        <h2 className={h2}>Counselor, psychotherapist or psychiatrist: who does what?</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th scope="col" className={th}>Who</th>
                <th scope="col" className={th}>Training</th>
                <th scope="col" className={th}>What they do</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={td}>Counselor or counselling psychologist</td>
                <td className={td}>Usually a master&rsquo;s degree in psychology or counseling</td>
                <td className={td}>
                  Talking support for stress, low mood, grief, marriage and family problems. Cannot prescribe medicine.
                </td>
              </tr>
              <tr>
                <td className={td}>Psychotherapist</td>
                <td className={td}>A psychologist or psychiatrist with further training in a therapy such as CBT</td>
                <td className={td}>Structured therapy over a number of sessions for a specific difficulty.</td>
              </tr>
              <tr>
                <td className={td}>Clinical psychologist</td>
                <td className={td}>In India, a specialist qualification registered with the Rehabilitation Council of India</td>
                <td className={td}>Assessment, testing and therapy for more serious conditions. Cannot prescribe medicine.</td>
              </tr>
              <tr>
                <td className={td}>Psychiatrist</td>
                <td className={td}>A medical doctor (MBBS) with a postgraduate degree in psychiatry</td>
                <td className={td}>Diagnoses mental illness and prescribes medicine. Some also offer therapy.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          In India the word &ldquo;counsellor&rdquo; is not a protected title, so it is reasonable to read a profile closely
          and to ask about training. The counselors on Najoomi describe theirs on their profiles; they include a counselling
          psychologist trained in CBT and practitioners with postgraduate and doctoral degrees in applied psychology. They do
          not prescribe medicine. If you are already under a psychiatrist, keep taking what you have been prescribed and tell
          your counselor about it. Counseling works alongside medical treatment and does not replace it.
        </p>

        <h2 className={h2}>What is Islamic counselling, and how does faith fit in?</h2>
        <p>
          Some people worry that seeing a counselor means their iman is weak. The Quran shows otherwise. Prophet Ya&rsquo;qub
          (peace be upon him) grieved for his son for years and said, &ldquo;I only complain of my suffering and my grief to
          Allah&rdquo; (Quran 12:86). The Prophet ﷺ wept when his son Ibrahim was dying and said that the eyes shed tears and
          the heart grieves, and we say only what pleases our Lord (Sahih al-Bukhari 1303). He also said that Allah has not
          sent down any disease without sending down its cure (Sahih al-Bukhari 5678). Looking for that cure is part of
          trusting Allah.
        </p>
        <p>In practice, a faith-aware counselor differs from any other in a few ways:</p>
        <ul className="list-disc ml-6">
          <li>You do not have to explain why salah, hijab, your parents&rsquo; wishes or a fear of sin matter to you.</li>
          <li>
            Dua, dhikr and reliance on Allah can be part of your coping plan if you want them to be. The Quran says hearts
            find rest in the remembrance of Allah (Quran 13:28).
          </li>
          <li>
            The working methods are still those of counseling: careful listening, questions, and practical exercises between
            sessions.
          </li>
        </ul>
        <p>
          A counselor is not a mufti. Questions of halal and haram, or whether a divorce has taken place, belong with a
          scholar. A good counselor will say so. How much religious content a session has is something you can ask for
          directly at the start.
        </p>

        <h2 className={h2}>What happens in a first session?</h2>
        <p>
          The first session is mostly the counselor getting to know you. Expect questions about what brought you, how long
          it has been going on, your sleep, appetite and daily routine, your family, and anything you have already tried. You
          decide how much to share. Nobody will push you to talk about something you are not ready for.
        </p>
        <p>
          Towards the end, the counselor usually tells you how they understand the problem and suggests a way forward,
          perhaps one or two things to try before you speak again. One session rarely settles a problem that has built up
          over years. Ask how many sessions they think you may need, so you can plan.
        </p>
        <p>A few things make the call go better:</p>
        <ul className="list-disc ml-6">
          <li>Find a room where you can speak freely, and use earphones.</li>
          <li>Check your internet connection and open the link five minutes early.</li>
          <li>Write down the two or three things you most want to talk about.</li>
          <li>Keep a note of any medicines you take and any diagnosis you have been given.</li>
        </ul>

        <h2 className={h2}>Is what you say kept private?</h2>
        <p>
          Sessions are one to one, and Najoomi describes its counseling as confidential. The privacy policy says personal
          information is not sold or rented to third parties, and payment details stay with the payment gateway. In Islam,
          too, what is shared in consultation is a trust: the Prophet ﷺ said the one whose advice is sought is entrusted
          (Jami at-Tirmidhi 2822). If something specific worries you, ask the counselor about it at the start of the
          session.
        </p>

        <h2 className={h2}>When is an online session not enough?</h2>
        <p>Online counseling suits most everyday struggles. It is not the right first step if:</p>
        <ul className="list-disc ml-6">
          <li>you are thinking about ending your life or harming yourself;</li>
          <li>you are hearing or seeing things other people do not, or holding fears that others say are not real;</li>
          <li>you have not slept or eaten properly for several days;</li>
          <li>someone at home is hurting you or you fear you may hurt someone;</li>
          <li>you depend on alcohol or drugs to get through the day.</li>
        </ul>
        <p>
          In these cases see a psychiatrist or go to the nearest hospital, and tell a family member you trust. In India the
          government&rsquo;s Tele-MANAS helpline is free and open 24 hours a day on 14416 or 1-800-891-4416, and 112 is the
          emergency number. Outside India, use your local emergency service. Counseling can begin, or continue, once you are
          safe.
        </p>

        <h2 className={h2}>Booking a session</h2>
        <p>
          If you have been putting this off, reading a few profiles is a small first step. See the{" "}
          <Link href="/practitioners/therapists" className={link}>counselors on Najoomi</Link>, or read more about{" "}
          <Link href="/services/islamic-counseling" className={link}>Islamic counseling</Link> as a service. Our articles on{" "}
          <Link href="/resources/depression-in-islam-and-counseling" className={link}>depression in Islam</Link> and{" "}
          <Link href="/resources/religious-ocd-waswasa-in-islam" className={link}>religious OCD and waswasa</Link> may also
          help you decide what kind of help you need. A counselor cannot promise how you will feel after one session, but
          you will have said it to someone trained to listen.
        </p>
      </>
    ),
  }),
];
