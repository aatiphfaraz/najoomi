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

/**
 * Batch E: jadu or illness, religious OCD (waswasa), quitting pornography.
 * Quran references were checked against the quran.com API and hadith against a published hadith dataset by text.
 * Clinical points follow the WHO, NHS and IOCDF pages named in the review notes. No Arabic text is typed here.
 * AI-drafted: a qualified scholar and a clinician should read these before their publish dates.
 */
export const articlesBatchE: Article[] = [
  makeArticle({
    id: "jadu-jinn-or-illness",
    title: "Jadu Ki Alamat: Is It Black Magic, a Jinn or an Illness?",
    description:
      "Jadu ki alamat, honestly explained: why the usual signs of black magic or jinn are not proof, which illnesses look the same, and what to do first.",
    date: "2026-12-26",
    image: "/art/mission-night.jpg",
    category: "Ruqyah, Mental Health, Spiritual Healing",
    keywords:
      "jadu ki alamat, jadu ki alamat in islam, kala jadu ki nishaniyan, signs of black magic in islam, sihr symptoms, jinn ka asar, jadu ki alamat aur ilaj, vashikaran ka tod, is schizophrenia caused by jinn",
    faqs: [
      {
        question: "Jadu ki alamat kya hain? What are the signs of black magic in Islam?",
        answer:
          "Neither the Quran nor any authentic hadith gives a list of signs. The lists you see online come from the experience of reciters, and every item on them (headaches, bad dreams, fights at home, a changed personality, failing work) also has medical or everyday causes. Treat them as a reason to see a doctor and to keep up your recitation, not as proof.",
      },
      {
        question: "How can I find out who did black magic on me?",
        answer:
          "You cannot, and nobody can tell you. Only Allah knows the unseen (Quran 27:65). An amil who names a person or describes one is guessing or claiming knowledge he does not have, and the Prophet ﷺ warned against going to such people (Sahih Muslim 2230). Protection does not need a name.",
      },
      {
        question: "Is schizophrenia caused by jinn?",
        answer:
          "Schizophrenia is a medical condition that psychiatrists diagnose and treat. According to the WHO it affects about 1 in 300 people, and treatment works. Believing in jinn does not change the need for that treatment. Continue the medicine as prescribed and recite the Quran alongside it.",
      },
      {
        question: "Can I do ruqyah and take medicine at the same time?",
        answer:
          "Yes, and you should. The Prophet ﷺ told people to use medical treatment (Sunan Abi Dawud 3855), and ruqyah is a dua for healing. One does not cancel the other. Never stop a prescribed medicine because a healer told you to.",
      },
      {
        question: "Kya vashikaran ya jadu ka tod karwana jaiz hai?",
        answer:
          "No. Removing magic with more magic, which is what a tod or kaat usually is, is not allowed. When the Prophet ﷺ was asked about this kind of counter-spell he said it is from the work of Shaytan (Sunan Abi Dawud 3868). The lawful remedy is reciting the Quran and the authentic duas.",
      },
      {
        question: "Should I visit an amil or wear a taweez for jadu?",
        answer:
          "You do not need to. You can recite Surah al-Fatiha, Ayat al-Kursi and the last three surahs over yourself every day. Stay away from anyone who gives amulets with numbers or writing you cannot read, asks for your mother's name, names a culprit or charges month after month.",
      },
    ],
    contentBody: (
      <>
        <p>
          <strong>Jadu</strong> (sihr, black magic) and jinn are real in Islam. But there is no list of jadu ki alamat in the
          Quran or the authentic hadith that proves a person has been affected, and no human being can tell you who did it. Most of
          what families take as signs, such as a sudden change in personality, hearing voices, constant fights at home, strange
          sensations in the body or work that keeps failing, has medical, psychological or everyday causes that can be treated. So
          do both things from the first day: see a doctor, and recite. Neither one cancels the other.
        </p>

        <h2 className={h2}>Is jadu real in Islam?</h2>
        <p>
          Yes. The Quran says people learned magic that could separate a man from his wife, and in the same verse it says they
          harm no one with it except by the permission of Allah (Quran 2:102). Surah al-Falaq teaches us to seek refuge from
          &ldquo;the blowers in knots&rdquo; (Quran 113:4). The Prophet ﷺ himself was affected by magic for a time. He responded
          by making long dua to Allah, and after Allah cured him he did not make a public matter of it, saying he disliked
          spreading evil among the people (Sahih al-Bukhari 5763).
        </p>
        <p>
          Jinn are real too, and a whole surah carries their name. That surah also says that people who used to seek help from
          jinn only ended up with a heavier burden (Quran 72:6). Believing in these things is part of faith. Blaming every
          difficulty on them is not.
        </p>

        <h2 className={h2}>Are the usual signs of black magic proof?</h2>
        <p>
          No. The lists of kala jadu ki nishaniyan come from what reciters say they have seen over the years, not from any text.
          Scholars who discuss them add that the symptoms of illnesses resemble each other and a person generally cannot be
          certain. Every item on those lists has ordinary explanations that deserve to be checked first.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th scope="col" className={th}>What the family notices</th>
                <th scope="col" className={th}>What a doctor would want to check</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={td}>Hearing voices, seeing things, believing people are plotting or that something controls their thoughts</td>
                <td className={td}>Psychosis, which can come with schizophrenia, bipolar disorder, severe depression, drug use, some physical illnesses or the weeks after childbirth</td>
              </tr>
              <tr>
                <td className={td}>A person who has &ldquo;changed&rdquo;: withdrawn, suspicious, angry, no interest in family or work</td>
                <td className={td}>Depression, early psychosis, thyroid problems; in an older person, the first stage of dementia</td>
              </tr>
              <tr>
                <td className={td}>Fits, fainting, blank staring, odd speech for a few minutes that the person does not remember</td>
                <td className={td}>Epilepsy and other seizure conditions</td>
              </tr>
              <tr>
                <td className={td}>Waking up unable to move, with a weight on the chest or a presence in the room</td>
                <td className={td}>Sleep paralysis, which is common and harmless</td>
              </tr>
              <tr>
                <td className={td}>Pain, heaviness, burning or crawling sensations when tests are normal</td>
                <td className={td}>Anxiety or depression felt in the body, nerve problems, vitamin deficiency</td>
              </tr>
              <tr>
                <td className={td}>Constant fights at home, a marriage that has gone cold</td>
                <td className={td}>Money pressure, conflict with in-laws, untreated low mood or anger</td>
              </tr>
              <tr>
                <td className={td}>Work or business failing again and again</td>
                <td className={td}>The market, debt, skills, planning, exhaustion</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          If the last row is your situation, our article on{" "}
          <Link href="/resources/kaamo-mein-rukawat" className={link}>rukawat in work and income</Link> goes through it in detail.
        </p>

        <h2 className={h2}>What do psychosis and schizophrenia look like?</h2>
        <p>
          These are the conditions most often mistaken for possession, so it helps to know them. In psychosis a person may hear
          voices nobody else hears, or see, smell or feel things that are not there. They may hold a fixed belief that others can
          see is untrue, for example that a neighbour is plotting to kill them or that someone is putting thoughts into their
          head. Their speech can jump from one subject to another. Many withdraw, stop looking after themselves and lose interest
          in everything. The person usually does not realise they are unwell, which is exactly why families conclude that
          something has taken hold of them.
        </p>
        <p>
          The World Health Organization says schizophrenia affects about 1 in 300 people and most often begins in the late teens
          or twenties. It is treatable. Care includes medicine, family support and talking therapy, and according to the WHO at
          least one in three people recover fully while many others live well with treatment. Doctors also find that the sooner
          treatment starts, the better it tends to go. Years spent going from one healer to another are years of that advantage
          lost.
        </p>
        <p>
          Only a psychiatrist who has examined the person can diagnose any of this. If a diagnosis has already been made and the
          treatment does not seem to be working, go back and say so. Medicines often need a change of dose or type, and they take
          weeks to show their effect. Do not stop them on anyone&rsquo;s advice except the doctor&rsquo;s, because stopping
          suddenly is one of the commonest reasons people fall ill again.
        </p>
        <p>
          If someone is talking about ending their life, refusing food and water, or becoming violent, take them to a hospital
          emergency department. In India you can also call Tele-MANAS on 14416, the government&rsquo;s free mental health helpline,
          at any hour.
        </p>

        <h2 className={h2}>Why do medical treatment and ruqyah go together?</h2>
        <p>
          The Prophet ﷺ said Allah has not created a disease without creating its treatment (Sahih al-Bukhari 5678). When some
          Bedouins asked whether they should use medicine, he told them to use it (Sunan Abi Dawud 3855). Ruqyah is a dua: you
          recite the words of Allah and ask Him to heal. A patient taking tablets for blood pressure still makes dua, and nobody
          sees a contradiction in that. It is the same here.
        </p>
        <p>
          If the cause is an illness, the medicine treats it and your recitation is still worship that
          Allah rewards. If something unseen is involved, the recitation is the remedy and the medical check-up has cost you
          nothing. Leaving out either one is the only choice that can hurt you.
        </p>
        <p>
          You can do ruqyah yourself: Surah al-Fatiha, Ayat al-Kursi and the last three surahs, morning and evening, with your
          five prayers in place. The full method is in our guide to{" "}
          <Link href="/resources/ruqyah-shariah-meaning-and-method" className={link}>ruqyah shariah</Link>, and the article on{" "}
          <Link href="/resources/nazar-evil-eye-in-islam" className={link}>nazar</Link> covers the daily adhkar for protection.
        </p>

        <h2 className={h2}>Can anyone tell you who did it?</h2>
        <p>
          No. &ldquo;None in the heavens and earth knows the unseen except Allah&rdquo; (Quran 27:65). In the hadith about the
          magic done to the Prophet ﷺ, he came to know the details because Allah informed him in answer to his dua. Revelation
          ended with him. An amil who tells you it was &ldquo;a woman in your family, fair, name starting with S&rdquo; is either
          guessing in a way that fits half the families in the country or claiming a knowledge no person has.
        </p>
        <p>
          The Prophet ﷺ said that whoever goes to a fortune-teller and asks him about something, his prayer is not accepted for
          forty nights (Sahih Muslim 2230), and that whoever believes what such a person says has cut himself off from what was
          revealed to Muhammad ﷺ (Sunan Abi Dawud 3904). A feeling after istikhara, a dream, or a calculation from names is not
          evidence against anyone either.
        </p>

        <h2 className={h2}>How do you recognise a fake amil?</h2>
        <ul className="list-disc ml-6">
          <li>He names a culprit, or describes one closely enough that you fill in the name yourself.</li>
          <li>He asks for your mother&rsquo;s name, a photograph, or a piece of clothing.</li>
          <li>He gives a taweez with numbers, grids or writing you cannot read, to tie, bury, burn or dissolve in water.</li>
          <li>
            He offers to &ldquo;cut&rdquo; the magic with a counter-spell (tod or kaat), or to do vashikaran in return. When the
            Prophet ﷺ was asked about <em>nushrah</em> he said it is from the work of Shaytan (Sunan Abi Dawud 3868). Scholars
            explain that this means undoing magic with magic, since ruqyah with the Quran is permitted.
          </li>
          <li>He charges every month for ongoing &ldquo;padhai&rdquo;, and there is always a fresh attack that needs another round.</li>
          <li>He says the effect has now moved to another member of the family, who must be treated as well.</li>
          <li>He tells you to stop medicines or to stay away from doctors.</li>
          <li>He wants to be alone with a woman, or hits, burns or frightens the patient.</li>
          <li>He guarantees a result in a fixed number of days.</li>
        </ul>
        <p>
          Someone trustworthy does the opposite. He recites the Quran and known duas aloud, lets the family sit in, is open about
          any fee and tells you to carry on with your treatment.
        </p>

        <h2 className={h2}>Why is accusing a relative a serious wrong?</h2>
        <p>
          Practising magic is one of the seven destructive sins the Prophet ﷺ listed (Sahih al-Bukhari 2766). To say that your
          sister-in-law or your daughter-in-law did jadu is to accuse her of that, with nothing behind the claim except a
          stranger&rsquo;s guess. The Quran tells believers to avoid suspicion because some suspicion is sin (Quran 49:12), and
          says those who hurt believing men and women over something they have not done carry the guilt of slander (Quran 33:58).
          The Prophet ﷺ called suspicion the most false kind of talk (Sahih al-Bukhari 6064).
        </p>
        <p>
          These accusations rarely stay private. Relatives stop visiting, marriages break, and the person accused, usually a woman
          who has married into the family, has no way of proving her innocence. If someone really does envy you, the protection is
          the same daily recitation, and it works without a name.
        </p>

        <h2 className={h2}>What should you do first?</h2>
        <ol className="list-decimal ml-6">
          <li>
            <strong>See a doctor.</strong> Start with a physician for physical symptoms. For voices, fixed strange beliefs or a
            big change in behaviour, see a psychiatrist. Tell them everything, including what the family believes is going on.
          </li>
          <li><strong>Recite every day</strong>, yourself, at home, and keep the five prayers.</li>
          <li><strong>Get rid of what is doubtful.</strong> Stop visiting amils, and stop using amulets whose writing you cannot read.</li>
          <li><strong>Do not name anyone</strong>, in the family or outside it.</li>
          <li>
            <strong>Give it time and keep notes.</strong> Write down what happens and when. It helps the doctor, and it often
            shows a pattern such as sleep, stress or a time of month that fear had hidden.
          </li>
        </ol>

        <h2 className={h2}>When to speak to someone</h2>
        <p>
          Voices, fixed false beliefs or any talk of self-harm need a psychiatrist in person. An online session is not the right
          place for those. For stress, low mood, fear or conflict at home, you can speak to one of the{" "}
          <Link href="/practitioners/therapists" className={link}>therapists on Najoomi</Link>. If you would like someone to
          recite with you or check that you are doing it correctly, our{" "}
          <Link href="/services/ruqyah-and-spiritual-cleansing" className={link}>ruqyah and spiritual cleansing</Link> service
          uses only the Quran and authentic duas, with no taweez, no naming of culprits and no counter-spells. Nobody there
          can promise a cure, because healing is from Allah.
        </p>
      </>
    ),
  }),

  makeArticle({
    id: "religious-ocd-waswasa-in-islam",
    title: "Religious OCD (Waswasa) in Islam: Intrusive Thoughts, Endless Doubts and Treatment",
    description:
      "Waswasa and religious OCD: what the Prophet ﷺ said about intrusive thoughts, why repeating wudu and salah feeds the doubt, and how CBT treats it.",
    date: "2026-12-26",
    image: "/resources/why-do-i-feel-uneasy.jpg",
    category: "Mental Health, Islamic Counseling, Worship",
    keywords:
      "waswasa, waswasa in islam, religious ocd islam, religious ocd islam treatment, waham ka ilaj, waham ki bimari ka ilaj, waswasa ki dua, bure khayalat se kaise bache, islam ocd intrusive thoughts, scrupulosity ocd islam, waswasa meaning",
    faqs: [
      {
        question: "Waswasa aur waham ka ilaj kya hai?",
        answer:
          "Stop acting on the doubt. Seek refuge with Allah once, do the act of worship one time at its normal standard, and do not repeat it or check. If the doubts take up hours of your day or you cannot stop repeating, that is religious OCD and it is treated with CBT, often together with medicine from a psychiatrist.",
      },
      {
        question: "Are blasphemous thoughts a sin? Have I left Islam because of them?",
        answer:
          "No. The Prophet ﷺ said Allah has forgiven his ummah what crosses their minds as long as they do not act on it or say it (Sahih al-Bukhari 5269). When Companions told him about thoughts too terrible to speak, he said their reaction was clear faith (Sahih Muslim 132).",
      },
      {
        question: "I keep repeating my wudu and salah. What should I do?",
        answer:
          "Wash each limb no more than three times, pray once, and ignore the doubt that comes afterwards. The Prophet ﷺ told a man who felt he had broken his wudu in prayer not to leave unless he heard a sound or noticed a smell (Sahih al-Bukhari 137). Scholars say a person with frequent waswasa should give it no attention at all.",
      },
      {
        question: "Does a thought about divorce count as talaq?",
        answer:
          "No. Thoughts that are not spoken or acted on are forgiven, and the early scholar Qatadah said that a divorce a man pronounces only in his mind has no effect (Sahih al-Bukhari 5269). If you are worried about words you actually said, ask one qualified scholar once and follow the answer.",
      },
      {
        question: "Is religious OCD from Shaytan or is it a mental illness?",
        answer:
          "The Quran describes whispering from Shaytan and from a person's own self, and medicine describes OCD as a treatable condition. You do not have to choose. The religious instruction and the treatment ask for the same thing: do not argue with the thought and do not perform the ritual it demands.",
      },
      {
        question: "Does therapy for religious OCD go against Islam?",
        answer:
          "No. Exposure and response prevention does not ask you to commit a sin. It trains you to make wudu once, pray once and let a thought pass without answering it, which is the standard the scholars themselves describe.",
      },
    ],
    contentBody: (
      <>
        <p>
          Unwanted thoughts against Allah or the deen, and doubts that make you repeat your wudu, your niyyah or your salah again
          and again, are not sins and do not mean your iman is weak. When some Companions told the Prophet ﷺ about thoughts they
          found too terrible to say aloud, he told them that this reaction was clear faith (Sahih Muslim 132). People call it{" "}
          <strong>waswasa</strong> or waham. When it takes hours of your day and does not stop however many times you repeat, it
          has a medical name as well: religious OCD, or scrupulosity. It is treated with a kind of CBT. The Islamic ruling and the
          treatment give you the same instruction, which is to stop acting on the doubt.
        </p>

        <h2 className={h2}>What is waswasa, and when is it OCD?</h2>
        <p>
          Waswasa means whispering. Surah an-Nas asks for refuge from the whisperer who whispers into people&rsquo;s chests (Quran
          114:4-5), and the Quran also says a person&rsquo;s own self whispers to them (Quran 50:16). Everybody gets passing
          thoughts of this kind. For most people they fade once they seek refuge with Allah and carry on, which is what the Quran
          tells us to do (Quran 7:200).
        </p>
        <p>
          Obsessive compulsive disorder is a different size of problem. A thought or doubt arrives and brings a spike of fear. To
          get rid of the fear you do something: wash again, restart the prayer, repeat the shahada, ask someone if it counted. The
          relief lasts a few minutes, then the doubt comes back and asks for more. Signs that it has crossed into OCD:
        </p>
        <ul className="list-disc ml-6">
          <li>it takes more than an hour of your day;</li>
          <li>you know you are overdoing it and still cannot stop;</li>
          <li>you have started to avoid or dread worship because of how long it takes.</li>
        </ul>
        <p>
          OCD is not caused by a lack of faith. It occurs in people of every religion and none, and it fastens onto whatever the
          person cares about most. For a practising Muslim that is the deen.
        </p>

        <h2 className={h2}>What does religious OCD look like in a Muslim?</h2>
        <ul className="list-disc ml-6">
          <li><strong>Wudu and ghusl:</strong> washing a limb ten times, a wudu that takes half an hour, fear that water did not reach a spot.</li>
          <li><strong>Purity:</strong> constant checking for drops of urine, washing clothes and floors that are already clean.</li>
          <li><strong>Salah:</strong> repeating the niyyah or the opening takbir, restarting over one letter, losing count of rak&rsquo;at.</li>
          <li><strong>Faith:</strong> insulting thoughts or images about Allah, the Prophet ﷺ or the Quran, followed by fear of having become a kafir.</li>
          <li><strong>Divorce:</strong> fear that a stray word, or only a thought, counted as talaq.</li>
          <li><strong>Sin and oaths:</strong> fear of having sworn something by accident, or that every good deed was for show.</li>
        </ul>

        <h2 className={h2}>What did the Prophet ﷺ say about intrusive thoughts?</h2>
        <p>
          A man came to him and said that he had thoughts he would rather be burnt to charcoal than speak about. The Prophet ﷺ
          said &ldquo;Allahu Akbar&rdquo; and praised Allah for reducing Shaytan&rsquo;s plot to mere whispering (Sunan Abi Dawud
          5112). He said that Shaytan comes to a person asking who created this and who created that, until he asks who created
          your Lord, and that when it reaches this point the person should seek refuge with Allah and stop (Sahih al-Bukhari
          3276). He also said that Allah has forgiven his ummah what crosses their minds, so long as they do not act on it or
          speak it (Sahih al-Bukhari 5269).
        </p>
        <p>
          Three things follow. The thought is not yours in the sense that matters, and you are not accountable for it. The
          distress you feel is evidence of faith. And the instruction is to disengage. He did not tell them to argue with the
          thought, prove it wrong or repeat something until it went away.
        </p>

        <h2 className={h2}>What does fiqh say about repeated doubts?</h2>
        <p>
          The rule that jurists built from the Sunnah is that certainty is not removed by doubt. A man complained that during
          salah he would feel as if he had broken his wudu. The Prophet ﷺ said he should not leave the prayer unless he heard a
          sound or noticed a smell (Sahih al-Bukhari 137). About someone unsure how many rak&rsquo;at he has prayed, he said to
          throw away the doubt and build on what he is sure of (Sahih Muslim 571). After showing how wudu is done with each limb
          washed three times, he said that whoever does more than this has done wrong (Sunan Abi Dawud 135).
        </p>
        <p>
          Scholars are even more direct with people who have frequent waswasa. The Hanafi jurist Ibn Abidin writes that such a
          person must cut off the doubt and give it no consideration. In practice:
        </p>
        <ul className="list-disc ml-6">
          <li>A doubt that comes after you have finished an act of worship is ignored.</li>
          <li>You do not repeat wudu or salah because of a feeling.</li>
          <li>For you, the cautious path is to do less. Washing a fourth time is the mistake, and stopping at three is the Sunnah.</li>
        </ul>
        <p>
          Allah says He has placed no hardship on you in the religion (Quran 22:78), and the Prophet ﷺ said the religion is easy
          and that whoever makes it hard on himself will be overcome by it (Sahih al-Bukhari 39).
        </p>

        <h2 className={h2}>How is religious OCD treated?</h2>
        <p>
          The standard treatment is cognitive behavioural therapy with exposure and response prevention, usually shortened to ERP.
          With a therapist you face the situation that triggers the doubt and then do not perform the ritual. The anxiety rises,
          and then it falls by itself. Each time that happens the doubt loses some of its grip. You begin with the easiest
          situations and work up.
        </p>
        <p>For a Muslim with waswasa, the exercises look like ordinary worship done once:</p>
        <ul className="list-disc ml-6">
          <li>making wudu with each limb washed the usual number of times, then praying without checking;</li>
          <li>saying the takbir once and continuing, even when it felt imperfect;</li>
          <li>letting a blasphemous thought sit there without repeating the shahada or istighfar to cancel it.</li>
        </ul>
        <p>
          Nothing in this asks you to sin. ERP asks you to practise at the standard the scholars set, in place of the one OCD
          sets. The NHS says people with fairly mild OCD usually need about 8 to 20 sessions, with practice at home in between. A
          psychiatrist may add medicine, usually an SSRI, when the OCD is more severe. It takes some months and it is hard work,
          but the NHS describes these treatments as very effective.
        </p>
        <p>
          A therapist who understands the faith knows where normal practice ends and the compulsion begins, will not treat your
          salah as the problem, and can work alongside a scholar you trust when a ruling needs settling once.
        </p>

        <h2 className={h2}>Why do reassurance and fatwa-hunting make it worse?</h2>
        <p>
          Asking is a compulsion too. Putting the same question to five muftis, reading rulings online until two in the morning,
          asking your wife whether you said the words properly: each answer brings relief for a short while, and then the mind
          says &ldquo;but what if this case is different?&rdquo; OCD specialists count repeated reassurance from family and from
          religious teachers among the rituals that keep the condition going.
        </p>
        <p>
          The way out is to choose one qualified scholar, ask once, write the answer down and follow it even when the doubt
          insists the scholar did not understand. Acting on a sound answer while still feeling unsure is not carelessness. It is
          the treatment.
        </p>

        <h2 className={h2}>What can the family do?</h2>
        <ul className="list-disc ml-6">
          <li>Do not mock, and do not call it weak faith or madness. The person is suffering and already knows it looks strange.</li>
          <li>
            Stop answering the same question. Say it kindly: &ldquo;We have answered that already. I am not going to answer again
            because it feeds the waswasa.&rdquo;
          </li>
          <li>Do not take part in the rituals, such as checking their clothes for them or waiting forty minutes outside the bathroom.</li>
          <li>Do not force or shame them out of it either. Agree on the plan with the therapist and keep to it.</li>
          <li>Notice the effort. Praying once and walking away is a real victory for someone with OCD.</li>
        </ul>

        <h2 className={h2}>Does the same apply to health anxiety and overthinking?</h2>
        <p>
          Largely, yes. The person who checks their pulse every hour, searches symptoms online and repeats tests that were normal
          is caught in the same loop of doubt, checking and short relief. So is the one who replays a conversation all night. CBT
          is the recommended treatment for health anxiety as well. The principle carries over: take the reasonable step once, such
          as seeing the doctor, then leave the result with Allah and stop checking.
        </p>

        <h2 className={h2}>What can you start doing today?</h2>
        <ol className="list-decimal ml-6">
          <li>Name it when it comes: &ldquo;this is waswasa&rdquo;.</li>
          <li>Seek refuge with Allah once and move on. Once only, so that it does not become a new ritual.</li>
          <li>Set your limits in advance: three washes, one takbir, one salah.</li>
          <li>When the urge to ask someone comes, wait until tomorrow. It is usually weaker by then.</li>
          <li>
            Read the <Link href="/resources/duas/dua-for-waswasa" className={link}>dua for waswasa</Link> as part of your morning
            and evening adhkar.
          </li>
        </ol>

        <h2 className={h2}>When to speak to someone</h2>
        <p>
          If this has gone on for months, or it is costing you your sleep, your work or your peace in salah, book a session with
          one of the <Link href="/practitioners/therapists" className={link}>therapists on Najoomi</Link>, who work with faith in
          mind. OCD often comes with low mood, and our article on{" "}
          <Link href="/resources/depression-in-islam-and-counseling" className={link}>depression in Islam</Link> explains when
          that needs attention too. If you ever have thoughts of harming yourself, contact a doctor straight away. In India you
          can call Tele-MANAS on 14416 at any hour.
        </p>
      </>
    ),
  }),

  makeArticle({
    id: "pornography-addiction-in-islam",
    title: "How to Stop Watching Pornography: An Islamic and Practical Guide",
    description:
      "For Muslims who want to stop watching pornography: what Islam says, how tawbah works after a relapse, a step-by-step plan and when therapy helps.",
    date: "2026-12-26",
    image: "/services/personalised-dua.jpg",
    category: "Islamic Counseling, Tawbah, Mental Health",
    keywords:
      "how to quit porn addiction, how to quit pornography, how to stop watching pornography in islam, is masturbation haram or makruh, musht zani ka gunah in islam, musht zani ka kaffara, lowering the gaze, tawbah after relapse, porn addiction therapy",
    faqs: [
      {
        question: "Is watching pornography haram in Islam?",
        answer:
          "Yes. Scholars of every school agree on this. The Quran tells believing men and women to lower their gaze and guard their chastity (Quran 24:30-31), and the Prophet ﷺ described the forbidden look as the zina of the eyes (Sahih al-Bukhari 6243). Seeing it on a screen makes no difference.",
      },
      {
        question: "Is masturbation haram or makruh?",
        answer:
          "Most scholars of the four schools consider it sinful. Maliki and Shafi'i texts call it haram. Hanafi scholars also class it as a sin, many using the term makruh tahrimi, and say a person who is overwhelmed, cannot marry and truly fears zina may be excused. A similar allowance is reported from Hanbali scholars. Nobody permits it together with pornography.",
      },
      {
        question: "Will Allah forgive me if I keep relapsing?",
        answer:
          "Yes, as long as you keep returning to Him sincerely. The Prophet ﷺ described a servant who sins, asks forgiveness, sins again and asks again, and each time Allah says He has forgiven him (Sahih al-Bukhari 7507). Allah says, do not despair of the mercy of Allah (Quran 39:53).",
      },
      {
        question: "Musht zani ka kaffara kya hai?",
        answer:
          "There is no fixed kaffara for it. What is required is sincere tawbah: stop, regret it and resolve not to return. Ghusl is necessary before you pray. Following a wrong deed with a good one, such as charity or extra prayer, is recommended (Jami at-Tirmidhi 1987).",
      },
      {
        question: "How do I stop when the urge comes at night?",
        answer:
          "Remove the opportunity before the urge arrives: charge your phone outside the bedroom and sleep earlier. When an urge does come, get up, make wudu and leave the room. Urges rise, peak and fade within minutes if you do not feed them.",
      },
      {
        question: "Is porn addiction a real medical condition?",
        answer:
          "The WHO's ICD-11 recognises compulsive sexual behaviour disorder, which can include pornography use that a person cannot control for six months or more and that damages their life. It is listed as an impulse control disorder, and experts still debate whether addiction is the right word. Either way, therapy helps.",
      },
    ],
    contentBody: (
      <>
        <p>
          You can stop, and falling back does not close the door. Watching pornography is haram by the agreement of scholars. The
          way out has two parts that work together: sincere tawbah every time, and practical changes to your phone, your routine
          and your sleep so that the next urge is easier to get through. Shame on its own does not work, and it usually feeds the
          habit. If you have tried for months and it is hurting your marriage, your work or your worship, getting help from a
          therapist is the sensible next step and nothing to be embarrassed about.
        </p>

        <h2 className={h2}>What does Islam say about pornography?</h2>
        <p>
          The Quran tells believing men to lower their gaze and guard their chastity, and says the same to believing women in the
          next verse (Quran 24:30-31). It does not only forbid zina. It says do not go near it (Quran 17:32). The Prophet ﷺ said
          the zina of the eyes is the look (Sahih al-Bukhari 6243). Scholars are agreed that this covers pornography, and that
          watching through a screen changes nothing.
        </p>
        <p>
          The Sunnah also makes a distinction that matters in an age of phones. The Prophet ﷺ told Ali (may Allah be pleased with
          him) not to follow one look with another, because the first is not held against you and the second is (Sunan Abi Dawud
          2149). An image that appears in front of you is not your sin. Staying on it, or going back to it, is the part you answer
          for.
        </p>

        <h2 className={h2}>Is masturbation haram?</h2>
        <p>
          Most scholars across the four schools consider it sinful. They cite the verses that praise those who guard their private
          parts except with their spouses and describe whoever seeks beyond that as overstepping (Quran 23:5-7). Maliki and
          Shafi&rsquo;i texts treat it as haram. Hanafi scholars also class it as a sin, many using the term makruh tahrimi, and
          they say that someone who is overwhelmed by desire, unable to marry and truly afraid of falling into zina may be
          excused. A similar allowance in cases of need is reported from Hanbali scholars.
        </p>
        <p>
          Three points are not disputed. Nobody permits it alongside pornography. It is not zina, and there is no fixed kaffara
          for it, so what it calls for is tawbah. And ghusl is required afterwards before you pray.
        </p>

        <h2 className={h2}>Why does shame keep the habit going?</h2>
        <p>
          Most people stuck in this know the cycle. An urge comes, you give in, and then the disgust arrives: I am a hypocrite,
          Allah will not accept anything from me. The low mood and the hiding that follow are exactly the state in which the next
          urge is strongest, because the habit has become your way of escaping bad feelings. Regret is useful. It is part of
          tawbah. Despair is something else, and it is what Shaytan wants from you.
        </p>
        <p>
          Allah says, &ldquo;O My servants who have transgressed against themselves, do not despair of the mercy of Allah. Indeed,
          Allah forgives all sins&rdquo; (Quran 39:53). He praises those who, when they do something shameful, remember Him and
          ask forgiveness and do not knowingly persist (Quran 3:135). The Prophet ﷺ described a servant who sins, asks
          forgiveness, sins again and asks again, and each time Allah says He has forgiven him (Sahih al-Bukhari 7507).
        </p>
        <p>
          So after a fall, do ghusl and pray the next salah on time. Do not let one sin talk you out of the prayer. The Quran says
          good deeds wipe out bad ones (Quran 11:114), and the Prophet ﷺ advised following a wrong deed with a good one (Jami
          at-Tirmidhi 1987).
        </p>
        <p>
          Keep it private as well. The Prophet ﷺ spoke against the person whose sin Allah had covered during the night and who
          then tells people about it in the morning (Sahih al-Bukhari 6069). Do not confess to friends or post about it. Asking
          one trustworthy person or a counselor for help is different from broadcasting it.
        </p>

        <h2 className={h2}>What is a practical plan for quitting?</h2>
        <ol className="list-decimal ml-6">
          <li>
            <strong>Learn your pattern.</strong> Write down the last three times: the hour, the place, what you were feeling. For
            most people it is late at night, alone, in bed with a phone, and bored, stressed, lonely or tired.
          </li>
          <li>
            <strong>Change the setting.</strong> Charge the phone outside the bedroom and buy a cheap alarm clock. Use the laptop
            in a shared room. Put a content filter on your devices and let someone else hold the password. Delete the apps and
            accounts where the slide usually begins. Leave the phone outside the bathroom.
          </li>
          <li>
            <strong>Ride the urge out.</strong> An urge behaves like a wave. It rises, peaks and falls within minutes, even if you
            do nothing about it. Therapists call this urge surfing. Notice it, say to yourself &ldquo;this is an urge and it will
            pass&rdquo;, breathe slowly, then stand up, make wudu and go to another room.
          </li>
          <li>
            <strong>Fill the gap.</strong> Empty hours and isolation are the main fuel. Plan the risky hour ahead of time: sleep
            earlier, exercise during the day, and spend evenings around people.
          </li>
          <li>
            <strong>Fast.</strong> The Prophet ﷺ told young people who were not able to marry to fast, because it restrains
            desire (Sahih al-Bukhari 5066). A voluntary fast once or twice a week is a good start.
          </li>
          <li>
            <strong>Marry if you are able to.</strong> The same hadith says marriage helps a person lower the gaze and guard
            chastity. Do not expect the nikah alone to end an established habit, though. It often continues after marriage unless
            you deal with it.
          </li>
          <li>
            <strong>Tell one person.</strong> A weekly check-in with a brother, a sister or a counselor you trust makes a real
            difference. Choose one person only.
          </li>
          <li>
            <strong>Plan for a slip.</strong> A slip after three clean weeks does not put you back at the beginning. Addiction
            researchers have a name for the thought &ldquo;I have ruined it now, so I may as well carry on&rdquo;: the abstinence
            violation effect. It turns one lapse into a week. Stop where you are, do ghusl, pray, work out what led to it and
            adjust the plan.
          </li>
        </ol>

        <h2 className={h2}>What if you are married?</h2>
        <p>
          Many married men and women struggle with this, and it is rarely about the spouse. The habit usually began years before
          the marriage. It still harms the marriage: it brings secrecy, it lowers interest in your husband or wife, and when it
          comes out the other person often feels betrayed and compared.
        </p>
        <p>
          Trust comes back through what your spouse can see. That means the phone left outside the bedroom, the filter installed,
          the counseling appointment kept, and patience with their anger without turning the blame on them. Whether and how to
          bring it up, if your spouse does not know, depends on your marriage. A counselor or a scholar can help you think that
          through.
        </p>
        <p>
          If you are the one who found out, your hurt is reasonable and you did not cause this. Checking their phone every night
          will not fix it. Ask for a clear plan and for outside help, and look after yourself while they do the work.
        </p>

        <h2 className={h2}>When is it a clinical problem?</h2>
        <p>
          The World Health Organization&rsquo;s ICD-11 includes compulsive sexual behaviour disorder. It describes a person who
          repeatedly fails to control intense urges for six months or more. The behaviour becomes a central focus of life, they
          have tried many times to cut down and failed, and they continue in spite of harm or even when it brings little
          satisfaction. Heavy pornography use can fall under this.
        </p>
        <p>
          Two details are worth knowing. The WHO lists it as an impulse control disorder and not as an addiction, and researchers
          still disagree about whether &ldquo;porn addiction&rdquo; is the right term. The American diagnostic manual, DSM-5, has
          no such diagnosis. The ICD-11 also says that distress which comes only from moral disapproval is not enough for the
          diagnosis. In other words, feeling terrible because you know it is haram is your conscience working, and it does not
          mean you have a disorder. You still want to stop, and the plan above is for you.
        </p>
        <p>
          See a therapist if any of these are true: you have been trying for months without progress, it takes hours of your
          week, you are missing work, salah or time with family because of it, or it has become your main way of coping with
          sadness or stress. The therapies studied most are CBT and acceptance and commitment therapy. The trials so far are few
          and small, but they show people reducing their use. A therapist has heard this before and will not be shocked. Low mood
          and anxiety often sit underneath the habit, and our article on{" "}
          <Link href="/resources/depression-in-islam-and-counseling" className={link}>depression in Islam</Link> explains the
          signs.
        </p>

        <h2 className={h2}>What about gaming and phone overuse?</h2>
        <p>
          The pattern is close. The WHO recognises gaming disorder, marked by loss of control over gaming, giving it priority over
          other parts of life, and continuing despite harm, usually over at least a year. In India, NIMHANS in Bengaluru has run a
          clinic for technology overuse since 2014. The same tools apply: learn your pattern, change the setting, fill the empty
          hours and protect your sleep.
        </p>

        <h2 className={h2}>When to speak to someone</h2>
        <p>
          If you are tired of fighting this alone, you can book a private session with one of the{" "}
          <Link href="/practitioners/therapists" className={link}>therapists on Najoomi</Link> or through our{" "}
          <Link href="/services/islamic-counseling" className={link}>Islamic counseling</Link> service, and say there what you
          have not been able to say to anyone else. The{" "}
          <Link href="/resources/duas/dua-for-forgiveness" className={link}>dua for forgiveness</Link> page has the words the
          Prophet ﷺ taught for returning to Allah. No counselor can promise a result. What they can give you is a plan and
          someone to answer to while you carry it out.
        </p>
      </>
    ),
  }),
];
