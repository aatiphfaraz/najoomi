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

/** Rewrites of three existing articles. Each keeps the id, image and date of the version in articles.tsx. */
export const articlesRefinedA: Article[] = [
  makeArticle({
    id: "why-do-i-feel-uneasy-even-when-everything-looks-fine",
    title: "Why Do I Feel Uneasy Even When Everything Looks Fine? Bechaini and Dil Ghabrana in Islam",
    description:
      "Feeling uneasy for no reason, even though you pray? See the common causes of bechaini, what the Quran says about the heart finding rest, and when to seek help.",
    date: "January 10, 2026",
    image: "/resources/spiritually-healthy-mind-islam.jpg",
    category: "Emotional Wellbeing, Islamic Counseling, Spiritual Wellness",
    keywords:
      "why do I feel uneasy for no reason, dil ghabrana in islam, bechaini ki wajah, feeling anxious even though I pray, heavy heart in islam, bechaini ki dua, peace of heart in islam, islamic counseling for anxiety",
    faqs: [
      {
        question: "Why do I feel uneasy for no reason?",
        answer:
          "There is usually a reason that has not been noticed yet: short sleep, too many responsibilities, grief that was never given room, a worry you have not named, or a health problem. Check these first. If the feeling stays for more than two weeks or affects daily life, see a doctor or counselor.",
      },
      {
        question: "Is dil ghabrana a sign of weak iman in Islam?",
        answer:
          "No. The Prophet ﷺ himself asked Allah for refuge from worry and grief (Sahih al-Bukhari 6369), and the Quran describes the anxious heart of the mother of Musa while counting her among the believers (Quran 28:10). A restless heart is a human state, not a judgement on your faith.",
      },
      {
        question: "Bechaini ki wajah kya hoti hai?",
        answer:
          "Bechaini most often comes from ordinary causes: lack of sleep, overwork, grief, family or money worries kept inside, or a medical issue such as a thyroid problem or anaemia. Sometimes it is a matter on your conscience that needs putting right. It is rarely one single cause.",
      },
      {
        question: "Why do I feel anxious even though I pray five times a day?",
        answer:
          "Salah is worship and a source of comfort, but it does not make a person immune to tiredness, illness or grief. The Prophet ﷺ said that no worry or distress reaches a Muslim without Allah expiating some of his sins by it (Sahih al-Bukhari 5641). Keep praying, and look into the practical causes as well.",
      },
      {
        question: "Which dua should I read when my heart feels restless?",
        answer:
          "The Prophet ﷺ used to say: O Allah, I seek refuge with You from worry and grief (Sahih al-Bukhari 6369). You can also read the dua of Yunus from Quran 21:87 and speak to Allah in your own words. Dua goes alongside rest, practical steps and professional help where needed.",
      },
    ],
    contentBody: (
      <>
        <p>
          <strong>Feeling uneasy when nothing is obviously wrong</strong>, which many of us call bechaini or dil ghabrana, is
          common and is not a verdict on your iman. Most often it comes from ordinary causes such as poor sleep, overload, grief
          that was never given room, or a health problem, and it eases once those are attended to. Islam&rsquo;s answer is to
          remember Allah, look after the body He gave you, and ask for help if the feeling stays.
        </p>

        <h2 className={h2}>Is feeling uneasy for no reason a sign of weak iman?</h2>
        <p>
          No. The Quran shows the hearts of believers in turmoil. When the mother of Musa (peace be upon him) placed her baby in
          the river, &ldquo;the heart of Moses&rsquo; mother became empty&rdquo;, and Allah says He bound her heart fast so that
          she would be of the believers (Quran 28:10). Allah says to the Prophet ﷺ, &ldquo;We already know that your breast is
          constrained by what they say&rdquo; (Quran 15:97). The Prophet ﷺ used to ask Allah for refuge from worry and grief
          (Sahih al-Bukhari 6369), and nobody seeks refuge from something that cannot reach them.
        </p>
        <p>
          The Companion Hanzalah once feared he had become a hypocrite, because the closeness he felt in the company of the
          Prophet ﷺ faded when he went home to his family and work. Abu Bakr told him the same happened to him. The Prophet ﷺ
          replied that if they stayed in that state all the time the angels would shake hands with them, and then said,
          &ldquo;there is a time for this and a time for that&rdquo; (Jami at-Tirmidhi 2514). The heart rises and falls, even
          in the best of people.
        </p>

        <h2 className={h2}>Bechaini ki wajah: what are the ordinary causes worth checking?</h2>
        <p>Unease that seems to have no reason usually has one that has not been noticed yet. Start here.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th scope="col" className={th}>Possible cause</th>
                <th scope="col" className={th}>What it can feel like</th>
                <th scope="col" className={th}>A first step</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={td}>Too little sleep</td>
                <td className={td}>Restless, irritable, a racing mind at night</td>
                <td className={td}>A fixed bedtime and waking time; phone away from the bed</td>
              </tr>
              <tr>
                <td className={td}>Overload</td>
                <td className={td}>Always switched on, unable to enjoy rest</td>
                <td className={td}>Write down everything you are carrying, then share or drop one thing</td>
              </tr>
              <tr>
                <td className={td}>Grief that was never given room</td>
                <td className={td}>A heaviness that returns long after a death, a miscarriage, a broken engagement or a move</td>
                <td className={td}>Let yourself grieve, and talk about the loss with someone</td>
              </tr>
              <tr>
                <td className={td}>Health</td>
                <td className={td}>Palpitations, tiredness, trembling, breathlessness</td>
                <td className={td}>See a doctor and describe the feeling; ask whether a check-up is needed</td>
              </tr>
              <tr>
                <td className={td}>A worry you have not named</td>
                <td className={td}>Background dread about money, family, marriage or exams</td>
                <td className={td}>Put it into one written sentence and decide on the next small action</td>
              </tr>
              <tr>
                <td className={td}>Something on your conscience</td>
                <td className={td}>Discomfort that sharpens when one subject comes up</td>
                <td className={td}>Put it right where you can, and ask Allah for forgiveness</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Thyroid problems, anaemia, hormonal changes, too much caffeine and some medicines can all cause restlessness or a
          racing heart, so a visit to the doctor is part of taking this seriously. Rest is also a duty. When Abdullah ibn Amr was
          fasting every day and praying all night, the Prophet ﷺ told him to stop, saying, &ldquo;Your body has a right over
          you, your eyes have a right over you&rdquo; (Sahih al-Bukhari 5199).
        </p>
        <p>
          On conscience: the Prophet ﷺ described sin as what wavers in your chest and you would hate people to find out about
          (Jami at-Tirmidhi 2389). If something comes to mind, deal with it. If nothing does, do not go hunting for a sin to
          blame. Unease is not proof that Allah is displeased with you.
        </p>

        <h2 className={h2}>What does the Quran say about the heart finding rest?</h2>
        <p>
          Allah says, &ldquo;Unquestionably, by the remembrance of Allah hearts are assured&rdquo; (Quran 13:28). The verse does
          not say a believer never feels unsettled. It says where the heart settles. Elsewhere Allah says, &ldquo;It is He who
          sent down tranquility into the hearts of the believers&rdquo; (Quran 48:4). Calm (sukoon, <em>sakinah</em>) is
          something He gives, so we ask Him for it and do not blame ourselves for failing to produce it on demand.
        </p>
        <p>
          The Quran also says that Allah does not burden a soul beyond its capacity (Quran 2:286) and that with hardship comes
          ease (Quran 94:5-6).
        </p>

        <h2 className={h2}>What can you do when your dil ghabrata hai? A short routine</h2>
        <ol className="list-decimal ml-6">
          <li>
            <strong>Name it.</strong> Say plainly what you feel, and tell Allah in your own words. Yaqub (peace be upon him)
            said, &ldquo;I only complain of my suffering and my grief to Allah&rdquo; (Quran 12:86).
          </li>
          <li>
            <strong>Make wudu and pray two rak&rsquo;at.</strong> Hudhayfah reported that when anything distressed the Prophet
            ﷺ, he prayed (Sunan Abi Dawud 1319).
          </li>
          <li>
            <strong>Read a dua the Prophet ﷺ taught.</strong> The wording is on our{" "}
            <Link href="/resources/duas/dua-for-anxiety-and-stress" className={link}>dua for anxiety and stress</Link> page,
            and the dua of Yunus is on the <Link href="/resources/duas/dua-for-hardship" className={link}>dua for hardship</Link>{" "}
            page.
          </li>
          <li><strong>Check the basics.</strong> Have you eaten, slept and been outdoors today?</li>
          <li><strong>Tell one person.</strong> A spouse, sibling or friend you trust. Saying it aloud often shrinks it.</li>
          <li>
            <strong>Keep one small daily act.</strong> A page of Quran or the dhikr after salah. The most beloved deed to Allah
            is the most regular one, even if it is little (Sahih al-Bukhari 6464).
          </li>
        </ol>
        <p>Give this a fair trial of a week or two, and notice what changes.</p>

        <h2 className={h2}>Why do I feel anxious even though I pray?</h2>
        <p>
          Salah is worship, and it brings comfort, but it is not a switch for feelings. A person who prays on time can still be
          exhausted, unwell or grieving. The Prophet ﷺ said that no fatigue, illness, sorrow, sadness, hurt or distress befalls
          a Muslim, even the prick of a thorn, without Allah expiating some of his sins by it (Sahih al-Bukhari 5641). These
          states reach Muslims, and they are counted for them, not against them.
        </p>
        <p>
          Some people are also troubled by unwanted thoughts about their faith. Companions told the Prophet ﷺ that they had
          thoughts they could not dare to speak of and disliked having, and he said, &ldquo;That is clear faith&rdquo; (Sunan
          Abi Dawud 5111). Scholars explain that their dislike of those thoughts was the sign of faith. Keep praying, and do
          not judge your salah by how you feel afterwards.
        </p>

        <h2 className={h2}>How do you tell passing unease from something that needs professional help?</h2>
        <p>
          Passing unease usually has a trigger you can find when you look, comes and goes, eases with rest, company and
          worship, and leaves you able to work and care for your family. See a doctor or mental health professional if:
        </p>
        <ul className="list-disc ml-6">
          <li>it is there on most days for more than two weeks;</li>
          <li>your sleep, appetite, work or studies are affected;</li>
          <li>you have sudden episodes of a pounding heart, breathlessness or shaking;</li>
          <li>the worry feels impossible to control, or you have started avoiding people and places;</li>
          <li>you feel low or have lost interest in things you used to enjoy.</li>
        </ul>
        <p>
          Chest pain, fainting or breathlessness should be checked by a doctor promptly, whatever you think the cause is. If you
          have thoughts of harming yourself, contact emergency services or a crisis helpline straight away; in India you can
          call the government&rsquo;s toll-free Tele-MANAS helpline on 14416. Seeking treatment is part of the Sunnah: the
          Prophet ﷺ said there is no disease Allah has created without also creating its treatment (Sahih al-Bukhari 5678).
        </p>

        <h2 className={h2}>When to speak to someone</h2>
        <p>
          If the unease has stayed for weeks, or you are tired of carrying it alone, speak to someone trained to help.
          Najoomi&rsquo;s <Link href="/services/islamic-counseling" className={link}>Islamic counseling</Link> service offers
          private online sessions with counselors who understand your faith, and you can read about our{" "}
          <Link href="/practitioners/therapists" className={link}>faith-based therapists</Link> before you book. A counselor
          cannot promise that the feeling will disappear, but can help you find where it comes from and what to do next.
        </p>
      </>
    ),
  }),

  makeArticle({
    id: "spiritually-healthy-mind-islam",
    title: "7 Signs of a Spiritually Healthy Mind in Islam: Qalb-e-Saleem, the Sound Heart",
    description:
      "Seven signs of a spiritually healthy mind in Islam, from gratitude to balance, with the Quranic idea of qalb e saleem (the sound heart) and a short self-check.",
    date: "2025-05-17",
    image: "/resources/spiritually-healthy-mind-islam.jpg",
    category: "Spiritual Wellness, Islamic Counseling, Self-Development",
    keywords:
      "spiritually healthy mind, qalb e saleem, signs of a sound heart in islam, islamic mental wellness, qalb e saleem meaning, spiritual health in islam, sound heart quran 26:89, how to purify the heart in islam",
    faqs: [
      {
        question: "What is a spiritually healthy mind in Islam?",
        answer:
          "It is what the Quran calls a sound heart: an inner life turned towards Allah, free of shirk and of ailments such as envy and arrogance. It shows in gratitude, patience, reliance on Allah, steady worship, thinking well of others, seeking forgiveness and balance. It does not mean never feeling sad or anxious.",
      },
      {
        question: "What is qalb e saleem?",
        answer:
          "Qalb e saleem (qalbun salim in Arabic) means a sound or whole heart. The Quran says that on the Day of Judgement wealth and children will not benefit anyone, but only one who comes to Allah with a sound heart (Quran 26:88-89), and it describes Prophet Ibrahim as having come to his Lord with one (Quran 37:84).",
      },
      {
        question: "What are the signs of a sound heart in Islam?",
        answer:
          "Seven practical signs are gratitude, patience, reliance on Allah, consistency in small deeds, a good opinion of others, quickness to seek forgiveness, and balance between worship, rest and family. Each is grounded in the Quran or authentic hadith. No one shows all seven perfectly all the time.",
      },
      {
        question: "Does anxiety or depression mean my heart is not sound?",
        answer:
          "No. Anxiety and depression are health conditions that can affect anyone, including people of strong faith. The Prophet ﷺ sought refuge with Allah from worry and grief (Sahih al-Bukhari 6369) and said Allah has created a treatment for every disease (Sahih al-Bukhari 5678). Seek help without guilt.",
      },
      {
        question: "How can I improve my Islamic mental wellness?",
        answer:
          "Keep the five prayers, read a little Quran with its meaning every day, say the morning and evening dhikr, seek forgiveness often, and look after sleep, food and company. Start small and stay regular. If a low or anxious state continues, speak to a doctor or counselor as well.",
      },
    ],
    contentBody: (
      <>
        <p>
          <strong>A spiritually healthy mind in Islam</strong> is what the Quran calls a sound heart, <em>qalbun salim</em>,
          known in Urdu as <strong>qalb-e-saleem</strong>: an inner life that is turned towards Allah and free of the things
          that corrupt it. Its signs can be seen in ordinary life: gratitude, patience, reliance on Allah, steady small deeds,
          a good opinion of others, quickness to seek forgiveness, and balance. It does not mean never feeling sad, worried or
          tired.
        </p>

        <h2 className={h2}>What is qalb-e-saleem, the sound heart?</h2>
        <p>
          The phrase comes from the dua of Prophet Ibrahim (peace be upon him), who speaks of &ldquo;the Day when there will not
          benefit anyone wealth or children, but only one who comes to Allah with a sound heart&rdquo; (Quran 26:88-89). The
          Quran then says of Ibrahim himself that he &ldquo;came to his Lord with a sound heart&rdquo; (Quran 37:84). Classical
          commentators explain the sound heart as one free of shirk and doubt, and many add that it is free of inner ailments
          such as envy, arrogance and malice.
        </p>
        <p>
          The Prophet ﷺ said that there is a piece of flesh in the body; if it is sound the whole body is sound, and if it is
          corrupted the whole body is corrupted, and that is the heart (Sahih al-Bukhari 52). In the Quran and Sunnah the
          &ldquo;heart&rdquo; covers much of what we now call the mind: belief, intention, thought and feeling. That is why
          Islamic mental wellness begins there.
        </p>

        <h2 className={h2}>What are the seven signs of a spiritually healthy mind?</h2>
        <ol className="list-decimal ml-6">
          <li>
            <strong>Gratitude (shukr).</strong> You notice what you have been given. Allah says, &ldquo;If you are grateful, I
            will surely increase you&rdquo; (Quran 14:7). The Prophet ﷺ advised looking at those who are below you and not
            at those above you, so that you do not belittle the favours of Allah upon you (Jami at-Tirmidhi 2513). Gratitude
            extends to people: whoever does not thank people has not thanked Allah (Sunan Abi Dawud 4811).
          </li>
          <li>
            <strong>Patience (sabr).</strong> You stay steady in difficulty without giving up on Allah. The Quran tells
            believers to seek help through patience and prayer (Quran 2:153). The Prophet ﷺ said that whoever tries to be
            patient, Allah will make him patient, and that no one is given a blessing better and greater than patience (Sahih
            al-Bukhari 1469). Patience is not silence about pain: Yaqub (peace be upon him) said, &ldquo;I only complain of my
            suffering and my grief to Allah&rdquo; (Quran 12:86).
          </li>
          <li>
            <strong>Reliance on Allah (tawakkul).</strong> You do what is in your hands and leave the outcome to Him.
            &ldquo;And whoever relies upon Allah, then He is sufficient for him&rdquo; (Quran 65:3). When a man asked whether to
            tie his camel or leave it loose and rely on Allah, the Prophet ﷺ said, &ldquo;Tie it and rely upon Allah&rdquo;
            (Jami at-Tirmidhi 2517).
          </li>
          <li>
            <strong>Consistency in small deeds.</strong> Your worship is regular and not a burst followed by a collapse. The
            Prophet ﷺ said that the most beloved deed to Allah is the most regular and constant, even if it is little (Sahih
            al-Bukhari 6464), and that the religion is easy and whoever overburdens himself in it will not be able to continue
            (Sahih al-Bukhari 39).
          </li>
          <li>
            <strong>A good opinion of others (husn-e-zann).</strong> You give people the benefit of the doubt. The Quran tells
            believers to avoid much assumption, because some assumption is sin, and not to spy or backbite (Quran 49:12). The
            Prophet ﷺ said, &ldquo;Beware of suspicion, for suspicion is the worst of false tales&rdquo; (Sahih al-Bukhari
            6064).
          </li>
          <li>
            <strong>Seeking forgiveness (istighfar).</strong> When you slip, you turn back quickly and do not despair. The
            Quran praises those who, when they wrong themselves, remember Allah and seek forgiveness and do not persist (Quran
            3:135). The Prophet ﷺ said he asked Allah for forgiveness more than seventy times a day (Sahih al-Bukhari 6307),
            and that every son of Adam sins and the best of those who sin are the repentant (Jami at-Tirmidhi 2499). The
            wording he called the best is on our{" "}
            <Link href="/resources/duas/dua-for-forgiveness" className={link}>dua for forgiveness</Link> page.
          </li>
          <li>
            <strong>Balance.</strong> Worship, family, work and rest each get their share. When Salman told Abu ad-Darda,
            &ldquo;Your Lord has a right on you, your soul has a right on you, and your family has a right on you&rdquo;, the
            Prophet ﷺ said that Salman had spoken the truth (Sahih al-Bukhari 1968). The Quran says to seek the home of the
            Hereafter and not to forget your share of the world (Quran 28:77).
          </li>
        </ol>

        <h2 className={h2}>How is your heart this week? A short self-check</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th scope="col" className={th}>Sign</th>
                <th scope="col" className={th}>Ask yourself</th>
                <th scope="col" className={th}>One small step</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={td}>Gratitude</td>
                <td className={td}>Did I thank Allah, and a person, for something specific?</td>
                <td className={td}>Name three blessings after Fajr</td>
              </tr>
              <tr>
                <td className={td}>Patience</td>
                <td className={td}>How did I react when something went wrong?</td>
                <td className={td}>Pause and pray two rak&rsquo;at before responding</td>
              </tr>
              <tr>
                <td className={td}>Reliance</td>
                <td className={td}>Am I worrying about an outcome I cannot control?</td>
                <td className={td}>Do today&rsquo;s part, then make dua and leave it</td>
              </tr>
              <tr>
                <td className={td}>Consistency</td>
                <td className={td}>Is there one deed I kept up all week?</td>
                <td className={td}>Choose one that is small enough to keep</td>
              </tr>
              <tr>
                <td className={td}>Good opinion</td>
                <td className={td}>Did I assume the worst about someone?</td>
                <td className={td}>Think of one innocent explanation, or ask them</td>
              </tr>
              <tr>
                <td className={td}>Forgiveness</td>
                <td className={td}>Did I turn back after a mistake, or avoid thinking about it?</td>
                <td className={td}>Say istighfar after each salah</td>
              </tr>
              <tr>
                <td className={td}>Balance</td>
                <td className={td}>Did my body, my family and my worship each get time?</td>
                <td className={td}>Fix one bedtime and one family meal</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          This is for private reflection, not a score. Nobody manages all seven every week, and the table measures neither
          your iman nor your mental health.
        </p>

        <h2 className={h2}>Does a sound heart mean never feeling sad or anxious?</h2>
        <p>
          No. The Prophet ﷺ wept when his son Ibrahim was dying and said that the eyes shed tears and the heart grieves, and we
          say only what pleases our Lord (Sahih al-Bukhari 1303). He used to ask Allah for refuge from worry and grief (Sahih
          al-Bukhari 6369). Feeling pain is human; the sound heart is known by where it turns.
        </p>
        <p>
          Anxiety disorders and depression are health conditions, not spiritual failures, and a person living with one can have
          a sound heart. The Prophet ﷺ said there is no disease Allah has created without also creating its treatment (Sahih
          al-Bukhari 5678). You can read the{" "}
          <Link href="/resources/duas/dua-for-anxiety-and-stress" className={link}>dua for anxiety and stress</Link> and see a
          doctor too.
        </p>

        <h2 className={h2}>How can you strengthen the heart day by day?</h2>
        <ul className="list-disc ml-6">
          <li>Guard the five prayers, even on days when you feel nothing in them.</li>
          <li>
            Read a little Quran with its meaning every day. &ldquo;Unquestionably, by the remembrance of Allah hearts are
            assured&rdquo; (Quran 13:28).
          </li>
          <li>
            After each salah, say the dua the Prophet ﷺ told Mu&rsquo;adh never to leave: O Allah, help me to remember You, to
            thank You and to worship You well (Sunan Abi Dawud 1522).
          </li>
          <li>Keep company with people who remind you of Allah, and spend less time where gossip and comparison are routine.</li>
          <li>Look after sleep, food and movement. The body carries the heart.</li>
        </ul>

        <h2 className={h2}>How can Islamic counseling help?</h2>
        <p>
          Some patterns are hard to shift alone: constant worry about the future, suspicion of people close to you, guilt that
          never turns into hope, or grief that has not eased. A counselor helps you see the pattern and practise a different
          response, and a faith-based counselor can do that without asking you to set your beliefs aside. Counseling is not a
          fatwa service, and it cannot promise a particular result.
        </p>

        <h2 className={h2}>When to speak to someone</h2>
        <p>
          If the self-check leaves you with the same difficulty week after week, or low mood or anxiety is affecting your
          sleep, work or worship, speak to someone. Najoomi&rsquo;s{" "}
          <Link href="/services/islamic-counseling" className={link}>Islamic counseling</Link> service offers private online
          sessions with faith-based therapists. If your questions are more about building a routine of worship and drawing
          closer to Allah, our <Link href="/services/spiritual-guidance" className={link}>spiritual guidance</Link> sessions
          are a private place to ask.
        </p>
      </>
    ),
  }),

  makeArticle({
    id: "spiritual-remedies-stress-anxiety",
    title: "Islamic Healing for Stress and Anxiety: Duas, Dhikr and Quran Verses for Peace of Mind",
    description:
      "Islamic remedies for stress and anxiety: the duas the Prophet taught for worry, Quran verses of comfort, dhikr, salah and daily habits, alongside medical help.",
    date: "2025-05-15",
    image: "/resources/spiritual-remedies-stress-anxiety.png",
    category: "Spiritual Wellness, Dua, Mental Health",
    keywords:
      "islamic remedy for anxiety, dua for stress, quran verses for anxiety, dhikr for peace of mind, tension door karne ki dua, pareshani ki dua, dua for anxiety and stress, islamic healing for anxiety",
    faqs: [
      {
        question: "What is the Islamic remedy for anxiety?",
        answer:
          "Islam teaches turning to Allah with the duas the Prophet ﷺ used for worry, keeping salah and dhikr as daily anchors, and taking practical means such as rest, talking to someone and medical treatment. These are acts of worship and comfort, not a guaranteed cure, and they go alongside professional help.",
      },
      {
        question: "Tension door karne ki dua kaun si hai?",
        answer:
          "The Prophet ﷺ used to say: O Allah, I seek refuge with You from worry and grief, from incapacity and laziness (Sahih al-Bukhari 6369). At times of distress he also said: there is no god but Allah, the Most Great, the Forbearing (Sahih al-Bukhari 6345). The Arabic is on our dua pages.",
      },
      {
        question: "Which Quran verses help with anxiety?",
        answer:
          "Verses often read for comfort include Quran 13:28 on hearts being assured by the remembrance of Allah, 2:286 on no soul being burdened beyond its capacity, 94:5-6 on ease with hardship, and 65:3 on Allah being sufficient for whoever relies on Him. Read them with their meaning.",
      },
      {
        question: "Which dhikr is best for peace of mind?",
        answer:
          "No single phrase is fixed for this. Authentic daily dhikr includes SubhanAllah, Alhamdulillah and Allahu Akbar thirty-three times after each prayer (Sahih al-Bukhari 843) and La hawla wa la quwwata illa billah, which the Prophet ﷺ called a treasure of Paradise (Sahih al-Bukhari 6384).",
      },
      {
        question: "Can dua and dhikr replace a doctor or therapist for anxiety?",
        answer:
          "No. The Prophet ﷺ told people to make use of medical treatment (Sunan Abi Dawud 3855) and said Allah has created a treatment for every disease (Sahih al-Bukhari 5678). Continue your dua and dhikr, and see a doctor or mental health professional if anxiety lasts or disrupts your life.",
      },
    ],
    contentBody: (
      <>
        <p>
          <strong>The Islamic approach to stress and anxiety</strong> (tension, pareshani, ghabrahat) is to turn to Allah with
          the duas the Prophet ﷺ taught for worry, to keep salah and dhikr as daily anchors, to take comfort from the Quran,
          and to use practical means such as rest, talking to someone and medical care. These bring comfort and reward. They are
          not a guaranteed cure, and they go alongside professional help, not in place of it.
        </p>
        <p>
          <strong>Important:</strong> this article is general information, not a diagnosis or medical advice. If you are
          thinking about harming yourself or ending your life, please contact your local emergency services or a crisis
          helpline straight away. In India you can call the government&rsquo;s toll-free Tele-MANAS helpline on 14416.
        </p>

        <h2 className={h2}>Tension door karne ki dua: what did the Prophet ﷺ teach for worry?</h2>
        <p>Several supplications for worry and distress are recorded. Their meanings are:</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th scope="col" className={th}>Meaning of the dua</th>
                <th scope="col" className={th}>Source</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={td}>
                  O Allah, I seek refuge with You from worry and grief, from incapacity and laziness, from cowardice and
                  miserliness, from being heavily in debt and from being overpowered by men.
                </td>
                <td className={td}>Sahih al-Bukhari 6369; the Prophet ﷺ used to say it.</td>
              </tr>
              <tr>
                <td className={td}>
                  There is no god but Allah, the Most Great, the Forbearing. There is no god but Allah, Lord of the heavens and
                  the earth, Lord of the Great Throne.
                </td>
                <td className={td}>Sahih al-Bukhari 6345; said at times of distress.</td>
              </tr>
              <tr>
                <td className={td}>There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.</td>
                <td className={td}>
                  Quran 21:87, the dua of Yunus. No Muslim supplicates with it for anything without Allah responding to him
                  (Jami at-Tirmidhi 3505).
                </td>
              </tr>
              <tr>
                <td className={td}>Sufficient for us is Allah, and He is the best Disposer of affairs.</td>
                <td className={td}>Quran 3:173; said by Ibrahim when he was thrown into the fire (Sahih al-Bukhari 4563).</td>
              </tr>
              <tr>
                <td className={td}>
                  O Allah, Your mercy is what I hope for. Do not leave me to myself for an instant, and put all my affairs in
                  good order. There is no god but You.
                </td>
                <td className={td}>Sunan Abi Dawud 5090; called the supplication of one who is distressed.</td>
              </tr>
              <tr>
                <td className={td}>O Living, O Self-Sustaining, in Your mercy I seek relief.</td>
                <td className={td}>Jami at-Tirmidhi 3524; said when a matter distressed him.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          The Arabic wording and transliteration are on our{" "}
          <Link href="/resources/duas/dua-for-anxiety-and-stress" className={link}>dua for anxiety and stress</Link> and{" "}
          <Link href="/resources/duas/dua-for-hardship" className={link}>dua for hardship</Link> pages. None of these
          narrations fixes a number of repetitions, so say them with attention to the meaning. Allah says, &ldquo;I respond
          to the invocation of the supplicant when he calls upon Me&rdquo; (Quran 2:186); the answer comes in the way and at
          the time He knows is best.
        </p>

        <h2 className={h2}>Which Quran verses speak to anxiety?</h2>
        <ul className="list-disc ml-6">
          <li>&ldquo;Unquestionably, by the remembrance of Allah hearts are assured&rdquo; (Quran 13:28).</li>
          <li>Allah does not burden a soul beyond its capacity (Quran 2:286).</li>
          <li>With hardship comes ease, said twice in succession (Quran 94:5-6).</li>
          <li>&ldquo;And whoever relies upon Allah, then He is sufficient for him&rdquo; (Quran 65:3).</li>
          <li>
            To Musa and Harun, afraid before Pharaoh: &ldquo;Fear not. Indeed, I am with you both; I hear and I see&rdquo;
            (Quran 20:46).
          </li>
          <li>The Prophet ﷺ to his companion in the cave: &ldquo;Do not grieve; indeed Allah is with us&rdquo; (Quran 9:40).</li>
          <li>
            Believers are told they will be tested with something of fear, hunger and loss, with good tidings for the patient
            (Quran 2:155).
          </li>
        </ul>
        <p>
          The Quran calls itself &ldquo;healing for what is in the breasts&rdquo; (Quran 10:57). Read these verses with a
          translation, slowly. They give comfort and direction; they are not a test that you fail if the anxiety remains.
        </p>

        <h2 className={h2}>How do salah and dhikr become daily anchors?</h2>
        <p>
          The Quran says to seek help through patience and prayer (Quran 2:153). Hudhayfah reported that when anything
          distressed the Prophet ﷺ, he prayed (Sunan Abi Dawud 1319). He said to Bilal, call the iqamah and give us comfort by
          it (Sunan Abi Dawud 4985), and he said that his comfort had been placed in prayer (Sunan an-Nasa&rsquo;i 3940).
          Five fixed prayers also give an anxious day a shape.
        </p>
        <p>
          The Prophet ﷺ compared one who remembers his Lord and one who does not to the living and the dead (Sahih al-Bukhari
          6407). A simple routine of dhikr for peace of mind:
        </p>
        <ol className="list-decimal ml-6">
          <li>
            <strong>After each salah:</strong> SubhanAllah, Alhamdulillah and Allahu Akbar thirty-three times each (Sahih
            al-Bukhari 843).
          </li>
          <li>
            <strong>Morning and evening:</strong> a few minutes of praise and dua. The Quran links praising Allah before
            sunrise and before sunset with patience over what people say (Quran 20:130).
          </li>
          <li>
            <strong>When worry rises:</strong> La hawla wa la quwwata illa billah, which the Prophet ﷺ called one of the
            treasures of Paradise (Sahih al-Bukhari 6384), or any dua from the table above.
          </li>
          <li>
            <strong>Before sleep:</strong> make wudu, lie on your right side and entrust your affairs to Allah with the bedtime
            dua (Sahih al-Bukhari 247).
          </li>
        </ol>

        <h2 className={h2}>Is there a Prophetic remedy (Tibb-e-Nabawi) for sadness?</h2>
        <p>
          One narration mentions food. When a relative of Aisha (may Allah be pleased with her) died, she would have{" "}
          <em>talbina</em>, a light barley porridge, cooked for the family, and said she heard the Prophet ﷺ say that talbina
          soothes the heart of the sick person and relieves some of his sadness (Sahih al-Bukhari 5417; also 5689). The wording is &ldquo;some&rdquo;
          sadness, in the setting of illness and bereavement. It is a comforting food from the Sunnah, not a treatment for an
          anxiety disorder, and it does not replace medical care. If you have a condition that restricts your diet, ask your
          doctor first.
        </p>

        <h2 className={h2}>Which everyday habits help alongside dua?</h2>
        <ul className="list-disc ml-6">
          <li>
            <strong>Sleep.</strong> The Prophet ﷺ told a Companion who prayed all night to sleep as well, saying, &ldquo;Your
            body has a right over you, your eyes have a right over you&rdquo; (Sahih al-Bukhari 5199).
          </li>
          <li>
            <strong>Movement.</strong> A daily walk and time outdoors help many people settle. The Prophet ﷺ said, &ldquo;Strive
            for that which will benefit you, seek the help of Allah, and do not feel helpless&rdquo; (Sunan Ibn Majah 79).
          </li>
          <li>
            <strong>Talking to someone.</strong> The Prophet ﷺ was told to consult those around him (Quran 3:159), and he
            described the believers as one body that feels the pain of any part (Sahih al-Bukhari 6011). Tell a person you
            trust what you are carrying.
          </li>
          <li>
            <strong>Leaving &ldquo;if only&rdquo;.</strong> The same hadith advises against saying &ldquo;if only I had done
            such and such&rdquo; and teaches us to say that Allah has decreed, and what He wills He does (Sunan Ibn Majah 79).
            Going over the past feeds worry.
          </li>
          <li><strong>Less fuel.</strong> Cut back on caffeine, late-night scrolling and constant news.</li>
        </ul>

        <h2 className={h2}>Do these replace professional help?</h2>
        <p>
          No. The Prophet ﷺ said there is no disease Allah has created without also creating its treatment (Sahih al-Bukhari
          5678), and when asked whether to use medical treatment he said to do so (Sunan Abi Dawud 3855). To the man who asked
          about leaving his camel untied, he said, &ldquo;Tie it and rely upon Allah&rdquo; (Jami at-Tirmidhi 2517). Seeing a
          doctor or therapist is tying the camel.
        </p>
        <p>
          Get an assessment if anxiety is present on most days for more than two weeks, if you have panic episodes, or if
          sleep, work or family life are affected. Whether medication is right for you is a decision to make with a doctor.
          <WhenLive from="2027-01-09">
            When worry comes with a lasting low mood, our article on{" "}
            <Link href="/resources/depression-in-islam-and-counseling" className={link}>depression in Islam and counseling</Link>{" "}
            explains the signs to look for.
          </WhenLive>
        </p>

        <h2 className={h2}>When to speak to someone</h2>
        <p>
          If stress or anxiety has gone on for weeks, speak to a doctor or mental health professional. If you would like
          someone who understands your faith, Najoomi&rsquo;s{" "}
          <Link href="/services/islamic-counseling" className={link}>Islamic counseling</Link> service offers private online
          sessions. If you want help choosing authentic duas and building a daily routine of dhikr for your situation, our{" "}
          <Link href="/services/personalised-dua-and-quranic-healing" className={link}>
            personalised dua and Quranic healing
          </Link>{" "}
          service can guide you. Neither is an emergency service, and no guide can promise an outcome.
        </p>
      </>
    ),
  }),
];
