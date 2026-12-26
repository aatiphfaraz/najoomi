import React from "react";
import Link from "next/link";
import type { Article } from "@/types/articleType";

/**
 * Services added in December 2026 from what visitors ask for in the chat queries.
 * They sit alongside the original services in services.tsx and use the same page layout.
 *
 * Quran references were checked against the quran.com API and hadith against a published hadith dataset by text.
 * Clinical points follow NHS, WHO and IOCDF guidance. AI-drafted: a clinician and a scholar should read these pages.
 * No prices, cities or outcomes are stated here on purpose; fees live on the practitioner profiles.
 */

const link = "transition-colors hover:text-gold-deep";
const wrap =
  "mb-6 [&>h3]:mt-[2.6rem] [&>h3]:mb-[0.9rem] [&>h3]:text-[clamp(1.7rem,3vw,2.2rem)] [&>h3]:leading-[1.15]";

/** Same divider the original service pages use. */
function Divider() {
  return <div className="mx-auto my-10 h-px w-24 bg-gold-light" aria-hidden="true" />;
}

function Quote({ text, source }: { text: string; source: string }) {
  return (
    <footer className="mt-8">
      <blockquote>
        &ldquo;{text}&rdquo;
        <br />
        <span className="mt-2 block font-sans text-sm text-mute">{source}</span>
      </blockquote>
    </footer>
  );
}

export interface NewServiceCard {
  title: string;
  subTitle: string;
  description: string;
  href: string;
}

/** Cards for the services grid, in the same Hinglish voice as `allServices`. Icons are added where these are wired in. */
export const newServiceCards: NewServiceCard[] = [
  {
    title: "Anxiety & Depression Therapy",
    subTitle: "Ghabrahat aur udaasi mein qualified therapist se baat karein",
    description:
      "Anxiety, panic, depression ya overthinking? Deen ko samajhne wale therapist ke saath private online session.",
    href: "anxiety-and-depression-therapy",
  },
  {
    title: "Waswasa & Religious OCD Therapy",
    subTitle: "Baar baar wuzu, baar baar shak: iska ilaj hai",
    description:
      "Bure khayalat aur waham se pareshan? CBT therapy aur sahih deeni rehnumai, dono ek saath.",
    href: "religious-ocd-and-waswasa-therapy",
  },
  {
    title: "Addiction & Habit Recovery",
    subTitle: "Buri aadat chhodni hai, bina sharmindagi ke",
    description:
      "Pornography, gaming ya phone ki lat? Confidential counseling, tauba aur ek practical plan.",
    href: "addiction-and-habit-recovery",
  },
  {
    title: "Career & Rizq Counseling",
    subTitle: "Kaam mein rukawat hai to agla qadam kya ho",
    description:
      "Job nahi mil rahi ya karobar ruk gaya? Practical career mashwara, dua aur tawakkul ke saath.",
    href: "career-and-rizq-counseling",
  },
  {
    title: "Family Mediation for Marriage",
    subTitle: "Ghar wale shaadi ke liye razi nahi?",
    description:
      "Walidain ya sasural se baat kaise karein: counselor ke saath tayyari aur family ke saath baithak.",
    href: "family-mediation-for-marriage",
  },
];

type ServiceInput = Pick<Article, "id" | "title" | "description" | "image" | "keywords" | "subject" | "faqs" | "contentBody">;

/** Fills in the metadata fields every entry in `serviceInfo` sets. */
function makeService(input: ServiceInput): Article {
  return {
    ...input,
    date: "2026-12-26",
    publisher: "Najoomi",
    category: "Counseling Services",
    rating: "general",
    audience: "all",
    summary: input.description,
    classification: "Counseling, Mental Health, Islamic Guidance",
    appleMobileWebAppCapable: "yes",
    appleMobileWebAppTitle: "Najoomi",
    appleMobileWebAppStatusBarStyle: "black-translucent",
    contentLanguage: "en",
    xUaCompatible: "IE=edge",
    dcTitle: input.title,
    dcDescription: input.description,
    dcPublisher: "Najoomi",
    dcLanguage: "en",
    dcSubject: input.subject,
  };
}

export const newServiceInfo: Article[] = [
  makeService({
    id: "anxiety-and-depression-therapy",
    title: "Online Therapy for Anxiety and Depression with a Faith-Aware Therapist",
    description:
      "Private online therapy for anxiety, panic, depression, health anxiety and overthinking, with a qualified therapist who understands and respects your faith.",
    image: "/resources/spiritual-remedies-stress-anxiety.png",
    keywords:
      "online therapy for anxiety, online therapy for anxiety and depression, online therapy for anxiety india, anxiety ka ilaj, depression ka ilaj, muslim therapist online, islamic therapy for depression, health anxiety treatment, overthinking ka ilaj, panic attack therapy",
    subject: "Online Therapy for Anxiety and Depression",
    contentBody: (
      <>
        <div className={wrap}>
          <h3>What this service is</h3>
          <p>
            A one-to-one video session with a therapist trained in psychology, for people living with constant worry, panic
            attacks, low mood, fear about their health or a mind that will not switch off. The therapist understands your
            faith, so you can talk about salah, guilt, family duty and tawakkul without first having to explain them. The
            methods are the ones used in mainstream therapy. Faith is part of the conversation as far as you want it to be.
          </p>

          <h3>Who it is for</h3>
          <ul className="list-disc ml-6">
            <li>
              <b>Anxiety and panic:</b> a racing heart, tight chest, dread before ordinary tasks, or sudden attacks of fear.
            </li>
            <li>
              <b>Depression:</b> weeks of low mood, tiredness, poor sleep, loss of interest, or feeling like a burden.
            </li>
            <li>
              <b>Health anxiety:</b> checking symptoms, repeating tests that came back normal, fear that will not settle.
            </li>
            <li>
              <b>Overthinking:</b> replaying conversations and decisions late into the night.
            </li>
            <li>
              <b>People already on medicine:</b> if a psychiatrist is treating you and you now want talking therapy alongside,
              this is a good fit. Keep taking what has been prescribed and tell your therapist about it.
            </li>
          </ul>

          <h3>What happens in the sessions</h3>
          <ul className="list-decimal ml-6">
            <li>
              <b>First session:</b> the therapist asks what has been happening, for how long, and how it affects sleep, work,
              worship and family. You decide how much to share.
            </li>
            <li>
              <b>A shared plan:</b> you agree what to work on first. For anxiety and depression this is usually cognitive
              behavioural therapy (CBT), which looks at the link between thoughts, feelings and what you do.
            </li>
            <li>
              <b>Practice between sessions:</b> small tasks such as a worry diary, a gradual return to things you have been
              avoiding, or a fixed sleep routine.
            </li>
            <li>
              <b>Review:</b> every few sessions you look together at what has changed and what to adjust.
            </li>
          </ul>
          <p>
            Talking therapy is not a second-best option. The World Health Organization describes psychological treatments as
            the first treatments for depression, combined with medicine when depression is moderate or severe, and the NHS
            advises people with generalised anxiety to try a psychological treatment such as CBT before medicine. How many
            sessions you need depends on you, and one session rarely settles a problem that built up over years. Our guide
            explains{" "}
            <Link href="/resources/how-online-islamic-counseling-works" className={link}>
              how an online session works
            </Link>{" "}
            from booking to the call itself.
          </p>

          <h3>Who the therapists are</h3>
          <p>
            The <Link href="/practitioners/therapists" className={link}>therapists on Najoomi</Link> include a counselling
            psychologist trained in CBT and practitioners with postgraduate and doctoral degrees in applied psychology. Each
            profile gives the therapist&rsquo;s training, experience and areas of work, so read it before you book. They are
            not psychiatrists and do not prescribe or change medicine.
          </p>

          <h3>How faith fits in</h3>
          <p>
            Feeling anxious or low is not a sign of weak iman. Prophet Ya&rsquo;qub (peace be upon him) grieved for years and
            said, &ldquo;I only complain of my suffering and my grief to Allah&rdquo; (Quran 12:86). The Prophet ﷺ himself
            asked Allah for refuge from worry and grief (Sahih al-Bukhari 6369), and said that Allah has not sent down a
            disease without sending down its cure (Sahih al-Bukhari 5678). Looking for that cure is part of trusting Allah.
            If you want dua and dhikr to be part of your plan, say so. The{" "}
            <Link href="/resources/duas/dua-for-anxiety-and-stress" className={link}>dua for anxiety and stress</Link> and our
            article on{" "}
            <Link href="/resources/depression-in-islam-and-counseling" className={link}>depression in Islam</Link> are good
            places to start reading.
          </p>

          <h3>When online therapy is not the right first step</h3>
          <ul className="list-disc ml-6">
            <li>You are thinking about ending your life or harming yourself.</li>
            <li>You are hearing or seeing things others do not, or hold fears others say are not real.</li>
            <li>You have not slept or eaten properly for several days.</li>
          </ul>
          <p>
            In these situations see a psychiatrist or go to the nearest hospital, and tell someone you trust today. In India
            you can call Tele-MANAS, the government&rsquo;s free mental health helpline, on 14416 at any hour. Therapy can
            begin once you are safe.
          </p>
        </div>
        <Divider />
        <Quote
          text="Those who have believed and whose hearts are assured by the remembrance of Allah. Unquestionably, by the remembrance of Allah hearts are assured."
          source="Quran 13:28"
        />
      </>
    ),
    faqs: [
      {
        question: "Is the therapist qualified?",
        answer:
          "The therapists on Najoomi include a counselling psychologist trained in CBT and practitioners with postgraduate and doctoral degrees in applied psychology. Each profile lists the therapist's training and experience. They are not psychiatrists and do not prescribe medicine.",
      },
      {
        question: "I am already taking medicine for depression or anxiety. Can I still book?",
        answer:
          "Yes. Talking therapy works alongside medicine, and many people use both. Keep taking what your psychiatrist has prescribed, do not change the dose on your own, and tell your therapist what you are taking.",
      },
      {
        question: "Anxiety ka ilaj kya hai? Does therapy actually work?",
        answer:
          "For most anxiety problems the recommended talking treatment is CBT, which teaches you to respond differently to anxious thoughts and to stop avoiding what you fear. It takes regular sessions and practice in between. No therapist can promise a result, but these are well-studied treatments.",
      },
      {
        question: "Will the therapist bring Islam into the session?",
        answer:
          "As much as you want. The therapist respects your faith and can include dua, dhikr and Islamic ideas about patience and trust in your plan. The working methods are still those of therapy, and rulings on halal and haram belong with a scholar.",
      },
      {
        question: "How are sessions held and how do I book?",
        answer:
          "Sessions are held online by video call. Choose a therapist from the therapists page, pick a time and pay online; the fee is shown on each profile. A confirmation email then brings you the link for the call.",
      },
      {
        question: "What if I am in crisis?",
        answer:
          "Online therapy is not an emergency service. If you have thoughts of suicide or self-harm, go to a hospital or see a psychiatrist, tell someone close to you, and in India call Tele-MANAS on 14416, which is free and open 24 hours.",
      },
    ],
  }),

  makeService({
    id: "religious-ocd-and-waswasa-therapy",
    title: "Therapy for Religious OCD and Waswasa",
    description:
      "Online therapy for religious OCD, waswasa and intrusive thoughts: CBT with exposure and response prevention, from a therapist who respects your worship.",
    image: "/resources/why-do-i-feel-uneasy.jpg",
    keywords:
      "religious ocd treatment, religious ocd islam, waham ka ilaj, waham ki bimari ka ilaj, waswasa ka ilaj, ocd treatment therapy, ocd treatment in india, intrusive thoughts islam, scrupulosity therapy, erp therapy for ocd",
    subject: "Therapy for Religious OCD and Waswasa",
    contentBody: (
      <>
        <div className={wrap}>
          <h3>What this service is</h3>
          <p>
            Therapy for people whose doubts in worship have taken over: wudu that takes half an hour, a prayer restarted
            again and again, blasphemous thoughts that will not leave, or constant fear of having said a divorce or lost
            their faith. People call it waswasa or waham. When it takes hours of your day and repeating never settles it, it
            is also a recognised condition, religious OCD, and it responds to treatment.
          </p>

          <h3>Signs this is for you</h3>
          <ul className="list-disc ml-6">
            <li>You wash, pray or repeat words far beyond what the Sunnah asks, and still feel it did not count.</li>
            <li>Unwanted thoughts against Allah, the Prophet ﷺ or the Quran arrive and horrify you.</li>
            <li>You ask family, imams or the internet the same question repeatedly and the relief never lasts.</li>
            <li>You have started to dread or avoid worship because of the time it takes.</li>
            <li>The same loop shows up outside worship, as checking, counting or seeking reassurance.</li>
          </ul>

          <h3>How the therapy works</h3>
          <p>
            The standard treatment is cognitive behavioural therapy with exposure and response prevention, usually called
            ERP. With your therapist you face the situation that triggers the doubt and then do not perform the ritual. The
            anxiety rises, then falls by itself, and each time the doubt loses some of its hold.
          </p>
          <ul className="list-decimal ml-6">
            <li>
              <b>Mapping:</b> you list the doubts, the rituals and how much time they take.
            </li>
            <li>
              <b>A ladder:</b> you order the situations from easiest to hardest and begin at the bottom.
            </li>
            <li>
              <b>Practice:</b> worship done once, at the normal standard. Wudu with each limb washed the usual number of
              times. One takbir. A thought left unanswered.
            </li>
            <li>
              <b>Family:</b> where it helps, the therapist explains to relatives how to stop feeding the reassurance loop
              without being harsh.
            </li>
          </ul>
          <p>
            Nothing in ERP asks you to commit a sin. It asks you to practise at the standard the scholars set and not the one
            OCD sets. A psychiatrist may add medicine when OCD is severe, and therapy continues alongside it.
          </p>

          <h3>Where a scholar comes in</h3>
          <p>
            Some doubts need a ruling settled once, for example what actually breaks wudu or whether words you said count as
            a divorce. A therapist is not a mufti and will not issue fatwas. The approach here is to put the question to one
            qualified scholar, once, write the answer down and build the therapy on it. Asking a second and third time is
            part of the condition, and the therapist will help you resist it.
          </p>

          <h3>What the Sunnah says about these thoughts</h3>
          <p>
            When Companions told the Prophet ﷺ about thoughts they found too terrible to speak, he said that this reaction
            was clear faith (Sahih Muslim 132). He said Allah has forgiven his ummah what crosses their minds as long as they
            do not act on it or speak it (Sahih al-Bukhari 5269), and he told a man who doubted his wudu during prayer not to
            leave unless he heard a sound or noticed a smell (Sahih al-Bukhari 137). The religious instruction and the
            treatment point the same way: do not act on the doubt. Our article on{" "}
            <Link href="/resources/religious-ocd-waswasa-in-islam" className={link}>religious OCD and waswasa in Islam</Link>{" "}
            explains this in full, and the{" "}
            <Link href="/resources/duas/dua-for-waswasa" className={link}>dua for waswasa</Link> page has the words to read.
          </p>

          <h3>Before you book</h3>
          <p>
            Read the profiles on the <Link href="/practitioners/therapists" className={link}>therapists page</Link> and choose
            someone who lists CBT. In your first session, say plainly that you want to work on OCD with ERP so the plan starts
            from there. If you also have thoughts of harming yourself, or the OCD has stopped you eating, sleeping or leaving
            the house, see a psychiatrist in person first. In India, Tele-MANAS on 14416 is free at any hour.
          </p>
        </div>
        <Divider />
        <Quote text="He has chosen you and has not placed upon you in the religion any difficulty." source="Quran 22:78" />
      </>
    ),
    faqs: [
      {
        question: "Waham ka ilaj kya hai?",
        answer:
          "When waham or waswasa has become constant, the treatment is CBT with exposure and response prevention: facing the doubt and not doing the ritual it demands, step by step with a therapist. A psychiatrist may add medicine in severe cases. Seeking refuge with Allah and ignoring the doubt is the religious side of the same instruction.",
      },
      {
        question: "Is religious OCD a mental illness or is it from Shaytan?",
        answer:
          "You do not have to choose. The Quran describes whispering, and medicine describes OCD as a treatable condition. Both tell you not to argue with the thought and not to act on it. Having OCD says nothing about the strength of your iman.",
      },
      {
        question: "Will therapy ask me to do something haram?",
        answer:
          "No. The exercises are ordinary worship done once: wudu with the normal number of washes, a prayer that is not restarted, a thought left alone. That is the standard scholars themselves describe for a person with frequent doubts.",
      },
      {
        question: "Are my blasphemous thoughts a sin?",
        answer:
          "No. Thoughts that come uninvited and that you hate are forgiven as long as you do not act on them or speak them (Sahih al-Bukhari 5269). The Prophet ﷺ called the distress they cause clear faith (Sahih Muslim 132).",
      },
      {
        question: "How long does treatment take?",
        answer:
          "It varies with how long the OCD has been there and how much you practise between sessions. The NHS says people with fairly mild OCD usually need about 8 to 20 sessions of therapy. Your therapist will give you an honest view after the first sessions; nobody can promise a number.",
      },
      {
        question: "Can my family join a session?",
        answer:
          "Yes, if you want them to. Family members often keep the cycle going by answering the same question or waiting through the rituals. A joint session can agree how they will respond from now on.",
      },
    ],
  }),

  makeService({
    id: "addiction-and-habit-recovery",
    title: "Confidential Counseling for Pornography, Gaming and Phone Addiction",
    description:
      "Private online counseling for Muslims who want to stop pornography, compulsive masturbation, gaming or phone overuse: tawbah without shame and a practical plan.",
    image: "/resources/spiritually-healthy-mind-islam.jpg",
    keywords:
      "porn addiction counseling, porn addiction treatment, porn addiction help, porn addiction recovery, how to quit pornography islam, musht zani chhodne ka tarika, mobile addiction treatment, gaming addiction counseling, muslim counselor for addiction",
    subject: "Counseling for Pornography, Gaming and Phone Addiction",
    contentBody: (
      <>
        <div className={wrap}>
          <h3>What this service is</h3>
          <p>
            A private, one-to-one session for a habit you have tried to stop on your own and could not: pornography,
            compulsive masturbation, hours lost to gaming, or a phone you cannot put down. You speak to a counselor who has
            heard this before and will not lecture you. The work is practical. You leave with a plan, and with someone to
            report back to.
          </p>

          <h3>Who it is for</h3>
          <ul className="list-disc ml-6">
            <li>You have promised yourself many times that this was the last time.</li>
            <li>The habit is costing you sleep, salah, study, work or closeness with your spouse.</li>
            <li>It has become your way of escaping stress, loneliness or low mood.</li>
            <li>You are married and it is hurting the marriage, or your spouse has found out.</li>
            <li>You are a parent or spouse of someone struggling and want to know how to help.</li>
          </ul>

          <h3>What we work on</h3>
          <ul className="list-decimal ml-6">
            <li>
              <b>Your pattern:</b> when, where and in what mood it happens. Most people find it is the same hour, the same
              place and the same feeling.
            </li>
            <li>
              <b>The setting:</b> where the phone sleeps, filters, the apps and accounts where the slide begins.
            </li>
            <li>
              <b>Urges:</b> how to sit through one without acting on it, and what to do with your hands and your attention
              while it passes.
            </li>
            <li>
              <b>What sits underneath:</b> stress, isolation, low mood or anxiety that the habit has been covering.
            </li>
            <li>
              <b>Slips:</b> a plan for the day you fall, so one lapse does not become a week.
            </li>
            <li>
              <b>Repair:</b> for married people, how to rebuild trust through things your spouse can see.
            </li>
          </ul>
          <p>
            The approaches studied most for compulsive pornography use are cognitive behavioural therapy and acceptance and
            commitment therapy. The research is still young, and no counselor can promise you a clean record. What a
            counselor can give you is structure and accountability, which most people cannot build alone.
          </p>

          <h3>Tawbah without shame</h3>
          <p>
            Shame keeps this habit alive. The low mood and secrecy after a fall are exactly the state in which the next urge
            is strongest. Islam separates regret, which is part of tawbah, from despair, which is not. Allah says, &ldquo;do
            not despair of the mercy of Allah. Indeed, Allah forgives all sins&rdquo; (Quran 39:53). The Prophet ﷺ described a
            servant who sins, asks forgiveness, sins again and asks again, and each time Allah says He has forgiven him
            (Sahih al-Bukhari 7507). He also disliked people broadcasting sins that Allah had kept covered (Sahih al-Bukhari
            6069), so telling one counselor in confidence is the right size of disclosure. Our guide on{" "}
            <Link href="/resources/pornography-addiction-in-islam" className={link}>how to stop watching pornography</Link>{" "}
            sets out the full plan, and the{" "}
            <Link href="/resources/duas/dua-for-forgiveness" className={link}>dua for forgiveness</Link> has the words the
            Prophet ﷺ taught.
          </p>

          <h3>Privacy</h3>
          <p>
            Sessions are one to one and online. You do not have to give details you are not ready to give, and nothing
            graphic is asked of you. If you would be more comfortable with a male or a female counselor, choose accordingly
            on the <Link href="/practitioners/therapists" className={link}>therapists page</Link>.
          </p>

          <h3>When you need more than counseling</h3>
          <p>
            See a psychiatrist in person if the habit comes with thoughts of self-harm, heavy use of alcohol or drugs, or
            behaviour that puts you or someone else at risk. In India, Tele-MANAS on 14416 is free and open at any hour.
            Counseling can continue alongside that care.
          </p>
        </div>
        <Divider />
        <Quote
          text="O My servants who have transgressed against themselves, do not despair of the mercy of Allah. Indeed, Allah forgives all sins."
          source="Quran 39:53"
        />
      </>
    ),
    faqs: [
      {
        question: "Is this confidential?",
        answer:
          "Sessions are private and one to one. You choose what to share, and you are not asked for graphic detail. In Islam what is shared in consultation is a trust, and counselors treat it that way.",
      },
      {
        question: "Is porn addiction a real condition?",
        answer:
          "The WHO's ICD-11 recognises compulsive sexual behaviour disorder, which can include pornography use a person cannot control for six months or more and that harms their life. Experts still debate whether addiction is the right word. Either way, if you want to stop and cannot, counseling helps.",
      },
      {
        question: "Will Allah forgive me if I keep falling back?",
        answer:
          "Yes, as long as you keep returning to Him sincerely. Allah says not to despair of His mercy (Quran 39:53), and the Prophet ﷺ described a servant who sins and repents again and again and is forgiven each time (Sahih al-Bukhari 7507). A slip is a reason to adjust the plan, and it does not cancel your tawbah.",
      },
      {
        question: "I am married. Should I tell my spouse?",
        answer:
          "It depends on your marriage, and there is no single answer. A counselor can help you think through whether, when and how, and how to rebuild trust if your spouse already knows.",
      },
      {
        question: "Can you help with gaming or phone addiction too?",
        answer:
          "Yes. The pattern is close: loss of control, the habit taking priority over the rest of life, and carrying on despite harm. The same tools apply, starting with your pattern, your setting and your sleep.",
      },
      {
        question: "How do I book?",
        answer:
          "Choose a counselor on the therapists page, pick a time and pay online; the fee is on each profile. You can write a line about what you want to work on, or simply say it at the start of the call.",
      },
    ],
  }),

  makeService({
    id: "career-and-rizq-counseling",
    title: "Career and Rizq Counseling: When Work Has Been Stuck for a Long Time",
    description:
      "Online counseling for people without work or with a failing business: practical career and decision support, with dua, tawakkul and Istikhara guidance.",
    image: "/services/spritual-guidance.jpg",
    keywords:
      "career counselling online, job nahi mil rahi kya kare, kaam me rukawat, rizq me barkat, karobar me barkat, business nahi chal raha kya kare, career guidance islam, istikhara for job, unemployment stress counseling",
    subject: "Career and Rizq Counseling",
    contentBody: (
      <>
        <div className={wrap}>
          <h3>What this service is</h3>
          <p>
            A session for people whose work has not moved for a long time: months or years without a job, a business that
            earns less every season, or one start after another that came to nothing. You talk it through with a counselor
            who looks at the practical side honestly and at what the long wait has done to your mind and your home. Dua,
            tawakkul and Istikhara are part of the conversation, in their proper place beside effort.
          </p>

          <h3>What we look at together</h3>
          <ul className="list-disc ml-6">
            <li>
              <b>What has actually been tried:</b> applications, interviews, the numbers of the business, the decisions that
              were put off.
            </li>
            <li>
              <b>The decision in front of you:</b> stay or switch field, take the lower-paid job, close the shop, move city,
              go abroad.
            </li>
            <li>
              <b>What the wait has cost:</b> confidence, sleep, temper, how you speak to your family, whether you have
              stopped trying because you expect a no.
            </li>
            <li>
              <b>A plan for the next three months:</b> a short list of steps you can check off, and one person to review
              them with.
            </li>
            <li>
              <b>The spiritual side:</b> istighfar, halal income, the duas the Sunnah teaches, and how to pray Istikhara
              over a real choice.
            </li>
          </ul>

          <h3>What this service will not do</h3>
          <ul className="list-disc ml-6">
            <li>It will not tell you when a job will come or which month the business will turn. Nobody knows that.</li>
            <li>It will not diagnose a &ldquo;bandish&rdquo; on your rizq, name anyone as the cause, or sell a remedy for it.</li>
            <li>It will not promise an outcome. It is not a placement agency, and the counselor does not find you a job.</li>
          </ul>

          <h3>Effort and tawakkul</h3>
          <p>
            The Quran tells us to spread out in the land after the prayer and seek the bounty of Allah (Quran 62:10), and it
            says Allah will not change the condition of a people until they change what is in themselves (Quran 13:11). The
            Prophet ﷺ said that if we relied on Allah as He deserves, He would provide for us as He provides for the birds,
            which leave hungry in the morning and return full (Jami at-Tirmidhi 2344). The birds still leave the nest. When a
            man asked whether to tie his camel or trust Allah, the answer was to tie it and trust Allah (Jami at-Tirmidhi
            2517). The session is built on the same idea: do what is in your hands, ask Allah for the rest, and consult
            before you decide, as the Quran told the Prophet ﷺ to do (Quran 3:159).
          </p>
          <p>
            Our article on{" "}
            <Link href="/resources/kaamo-mein-rukawat" className={link}>kaam mein rukawat</Link> goes through the causes
            worth checking, and the pages for the{" "}
            <Link href="/resources/duas/dua-for-rizq-and-job" className={link}>dua for rizq and a job</Link> and the{" "}
            <Link href="/resources/duas/dua-for-debt" className={link}>dua for relief from debt</Link> give authentic wording
            to read.
          </p>

          <h3>Who you will speak to</h3>
          <p>
            The <Link href="/practitioners/therapists" className={link}>counselors on Najoomi</Link> are trained in
            psychology and work with stress, low mood and family strain. They help you think clearly and decide; they are not
            recruiters or financial advisers, and for legal or investment questions you should ask a professional in that
            field. If your question is mainly about duas or a decision you want to pray Istikhara over, the{" "}
            <Link href="/services/istikhara-guidance" className={link}>Istikhara guidance</Link> and{" "}
            <Link href="/services/personalised-dua-and-quranic-healing" className={link}>personalised dua</Link> services may
            suit you better.
          </p>

          <h3>If the pressure has become too much</h3>
          <p>
            Long unemployment and debt wear people down. If you have had thoughts of ending your life, tell someone close to
            you and see a doctor today. In India you can call Tele-MANAS on 14416, free, at any hour.
          </p>
        </div>
        <Divider />
        <Quote
          text="And whoever relies upon Allah, then He is sufficient for him. Indeed, Allah will accomplish His purpose."
          source="Quran 65:3"
        />
      </>
    ),
    faqs: [
      {
        question: "Job nahi mil rahi, kya karein?",
        answer:
          "Look at both sides together. On the practical side, have someone in your field review your CV and the roles you apply for, practise interviews aloud and ask for feedback. On the spiritual side, keep up istighfar, the five prayers and dua, and make sure your income is halal. A counselor can help you turn this into a plan you follow week by week.",
      },
      {
        question: "Can you tell me when I will get a job or when my business will improve?",
        answer:
          "No, and nobody can. Knowledge of the future is with Allah alone. What the session gives you is a clearer view of your options and a plan for what is in your control.",
      },
      {
        question: "Someone told me there is a bandish on my rizq. Can you remove it?",
        answer:
          "We do not diagnose or remove bandish, and we advise caution with anyone who offers to for a fee. Long delays usually have causes you can find and work on. For protection, the Sunnah teaches the daily adhkar, Ayat al-Kursi and the last two surahs, which cost nothing.",
      },
      {
        question: "Is this career counselling or religious guidance?",
        answer:
          "Both, in their proper places. The counselor helps you weigh a decision and make a practical plan, and also talks through tawakkul, dua and Istikhara. It is not a recruitment service and does not replace advice from someone working in your field.",
      },
      {
        question: "I feel hopeless after years without work. Is that weak faith?",
        answer:
          "No. Feeling worn down after repeated rejection or loss is a human response. If low mood, poor sleep or hopelessness has lasted more than two weeks, say so in the session, because that deserves attention in its own right.",
      },
      {
        question: "How do I book?",
        answer:
          "Choose a counselor on the practitioners page, pick a time and pay online; the fee is shown on each profile. It helps to bring a short list of what you have tried and the decision you are facing.",
      },
    ],
  }),

  makeService({
    id: "family-mediation-for-marriage",
    title: "Family Mediation for Marriage: When Parents or In-Laws Do Not Agree",
    description:
      "Online mediation with a counselor when parents oppose a marriage or a couple is in conflict with the wider family: prepare the conversation, then sit together.",
    image: "/services/marriage-guidance.jpg",
    keywords:
      "parents not agreeing for marriage, parents not agreeing for marriage islam, ghar wale shadi ke liye nahi maan rahe, love marriage ke liye parents ko kaise manaye, family counselling online, family mediation marriage, in laws problems counseling, sasural ke jhagde",
    subject: "Family Mediation for Marriage",
    contentBody: (
      <>
        <div className={wrap}>
          <h3>What this service is</h3>
          <p>
            Help with the conversation itself. When parents refuse a proposal, when in-laws and a couple have stopped
            speaking, or when every family meeting ends in the same argument, a counselor works with you to prepare what to
            say, and then, if the family agrees, sits with both sides in a joint session. Our{" "}
            <Link href="/services/marriage-and-relationship-guidance" className={link}>
              marriage and relationship guidance
            </Link>{" "}
            service is for general advice about a rishta or a marriage. This one is for the specific job of getting a family
            to talk and listen.
          </p>

          <h3>Situations we work with</h3>
          <ul className="list-disc ml-6">
            <li>Your parents will not agree to the person you want to marry, or his or her parents will not.</li>
            <li>A proposal is stuck over caste, biradari, sect, income, a previous marriage or distance.</li>
            <li>You are married and one set of parents has turned against your spouse.</li>
            <li>Brothers, sisters and in-laws have taken sides and the couple is caught in the middle.</li>
            <li>A separation is being discussed and the elders want one honest attempt at reconciliation first.</li>
          </ul>

          <h3>How it works</h3>
          <ul className="list-decimal ml-6">
            <li>
              <b>Your session first:</b> you explain the situation in private. The counselor asks what your parents have
              actually said, what they fear, and what you have already tried.
            </li>
            <li>
              <b>Preparing the conversation:</b> who should speak, which elder your parents respect, what to bring (facts
              about the person and the family, answers to the real objection), and what not to say.
            </li>
            <li>
              <b>A joint session, if they agree:</b> the counselor keeps the conversation calm, lets each side finish, and
              separates the objections that can be answered from the ones that are about fear or hurt.
            </li>
            <li>
              <b>Next steps:</b> what each side will do before speaking again. Sometimes that is a meeting between families,
              sometimes it is time.
            </li>
          </ul>
          <p>
            Nobody is forced into a joint session, and a counselor cannot make a parent say yes. Many people find that the
            first two steps alone change how the next conversation at home goes.
          </p>

          <h3>The Islamic basis for mediation</h3>
          <p>
            The Quran tells believers to make peace between their brothers (Quran 49:10) and says of spouses in dispute,
            &ldquo;settlement is best&rdquo; (Quran 4:128). When a couple is close to breaking, it asks for an arbiter from
            his family and one from hers, and promises that if they want to set things right, Allah will bring them together
            (Quran 4:35). Sitting down with a fair third person is the method the Quran itself gives. The Prophet ﷺ also said
            that the one whose advice is sought is in a position of trust (Jami at-Tirmidhi 2822).
          </p>

          <h3>What the counselor does not do</h3>
          <ul className="list-disc ml-6">
            <li>
              <b>Fatwas:</b> questions about a wali&rsquo;s consent, the validity of a nikah or whether a divorce has taken
              place belong with a qualified scholar. The counselor will tell you when you have reached that point.
            </li>
            <li>
              <b>Taking sides:</b> the counselor is not there to win the argument for you. Parents who feel ambushed stop
              listening.
            </li>
            <li>
              <b>Wazifas to change someone&rsquo;s mind:</b> no dua or amal makes a parent agree. Ask Allah for what is good,
              pray Istikhara, and do the talking.
            </li>
            <li>
              <b>Encouraging secrecy:</b> a secret nikah or leaving home usually makes reconciliation much harder later.
            </li>
          </ul>

          <h3>Reading before you book</h3>
          <p>
            Our articles on{" "}
            <Link href="/resources/parents-refuse-marriage-in-islam" className={link}>
              what to do when parents refuse a marriage
            </Link>{" "}
            and{" "}
            <Link href="/resources/husband-wife-problems-in-islam" className={link}>a marriage under strain</Link> cover the
            Islamic rulings and practical steps, and the{" "}
            <Link href="/resources/duas/dua-for-husband-and-wife" className={link}>dua for husband and wife</Link> page has
            the Quranic dua for peace at home. When you are ready, choose a counselor who lists family work on the{" "}
            <Link href="/practitioners/therapists" className={link}>therapists page</Link>.
          </p>

          <h3>If you are not safe</h3>
          <p>
            Mediation is not the right tool where there is violence, threats, confinement or a forced marriage. Your safety
            comes first. Reach a relative you trust or the police, and in India women can call the 181 helpline or the
            emergency number 112.
          </p>
        </div>
        <Divider />
        <Quote
          text="If they both desire reconciliation, Allah will cause it between them. Indeed, Allah is ever Knowing and Aware."
          source="Quran 4:35"
        />
      </>
    ),
    faqs: [
      {
        question: "Ghar wale shadi ke liye nahi maan rahe, kya karein?",
        answer:
          "Find out the real objection first, because the stated one is often not the whole of it. Involve an elder your parents respect, bring facts about the person and the family, give it time, and pray Istikhara. A counselor can help you prepare that conversation and, if your parents agree, sit with both sides.",
      },
      {
        question: "Will the counselor convince my parents?",
        answer:
          "No one can promise that. The counselor's job is to help each side hear the other and to separate objections that can be answered from fears that need time. The decision stays with your family.",
      },
      {
        question: "Do my parents have to join?",
        answer:
          "No. You can use the sessions on your own to prepare. A joint session only happens if everyone invited agrees to it, and it works best when the invitation comes through someone your parents trust.",
      },
      {
        question: "How is this different from marriage and relationship guidance?",
        answer:
          "Marriage and relationship guidance is general advice about a proposal or a marriage. Family mediation is a structured process for one conflict with the wider family: a private session to prepare, then a joint conversation with a neutral counselor.",
      },
      {
        question: "Can the counselor tell me whether I can marry without my wali's consent?",
        answer:
          "That is a fiqh question and belongs with a qualified scholar, since the schools differ on it. The counselor can help you with the family conversation and tell you which questions to take to a scholar.",
      },
      {
        question: "Is there a wazifa to make parents agree to a love marriage?",
        answer:
          "No authentic dua or wazifa makes another person agree, and anything sold with that promise should be avoided. Make dua for what is good for you, pray Istikhara, and put your effort into the conversation with your family.",
      },
    ],
  }),
];
