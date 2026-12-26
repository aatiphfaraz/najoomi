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

export const articlesBatchF: Article[] = [
  makeArticle({
    id: "quran-khani-for-new-house",
    title: "Quran Khani for a New House: What to Recite, What the Sunnah Says and How to Arrange It",
    description:
      "Naye ghar mein Quran Khani: what the Sunnah establishes for a new home, what scholars say about the gathering, what to recite and a checklist for the day.",
    date: "2026-12-26",
    image: "/services/quran-khani.jpg",
    category: "Quran, New Home, Islamic Traditions",
    keywords:
      "quran khani for new home, quran khani new house, naye ghar mein quran khani karna kaisa hai, naye ghar me jane ki dua, what to read when moving into new house islam, griha pravesh in islam, moving into new house islam, ladies quran khani",
    faqs: [
      {
        question: "Naye ghar mein Quran Khani karna kaisa hai?",
        answer:
          "Reciting the Quran in your home is good by agreement. Scholars differ about holding a gathering for it when you move in: some advise against the custom, others allow or encourage it. All agree it is not obligatory, has no fixed day and must not be treated as a ritual that makes the house safe.",
      },
      {
        question: "What should I read when moving into a new house in Islam?",
        answer:
          "Surah al-Baqarah is the one recitation with a clear hadith: Shaytan leaves the house in which it is recited (Sahih Muslim 780). Say Bismillah and give salam when you enter, pray some nafl prayers there, and make dua for a blessed home.",
      },
      {
        question: "Is there a griha pravesh in Islam?",
        answer:
          "No. Islam has no housewarming ceremony, no auspicious date or time for moving in, and no rule about which direction the door should face. You may move in on any day. A meal to thank Allah and host family and neighbours is allowed, but it is not required.",
      },
      {
        question: "Can women hold a ladies-only Quran Khani?",
        answer:
          "Yes. Women reciting together in a home, with a woman leading the dua, is common and needs no male reciter. In the Hanafi school a woman does not recite the Quran during her period, but she can attend, listen, make dhikr and join the dua.",
      },
      {
        question: "Do I have to complete the whole Quran before living in a new house?",
        answer:
          "No. Nothing in the Quran or Sunnah makes a khatm a condition for moving in, and you do not need to wait for one. You can live in the house from the first day and recite a little there every day.",
      },
      {
        question: "Can a Quran Khani for a new home be arranged online?",
        answer:
          "Yes. Najoomi arranges Quran Khani online only, by video call or audio call, with huffaz and qaris. We do not send reciters to homes. You share the occasion and the names for the dua, choose a full khatm or selected surahs, and join the recitation and dua live from your new home.",
      },
    ],
    contentBody: (
      <>
        <p>
          Islam has no fixed ceremony for moving into a new house. What the Sunnah does teach is simple: recite Surah al-Baqarah in
          the home, say Bismillah and give salam when you walk in, pray there, and thank Allah for the roof over your head. A{" "}
          <strong>Quran Khani for a new house</strong> is a South Asian custom built around those things. Scholars differ on the
          gathering itself, but none of them calls it obligatory, and none ties it to a particular date.
        </p>

        <h2 className={h2}>Is there an Islamic version of griha pravesh?</h2>
        <p>
          No. There is no <em>muhurat</em> in Islam, no lucky day for shifting and no direction a door must face. The Prophet ﷺ
          rejected the idea of bad omens altogether (Sahih al-Bukhari 5757). If the house is ready on a Tuesday afternoon, you can
          move in on Tuesday afternoon. You also do not need to wait for a khatm before you sleep there.
        </p>

        <h2 className={h2}>What does the Sunnah establish for a home?</h2>
        <p>These are for every home, old or new, and they are meant to continue long after moving day.</p>
        <ul className="list-disc ml-6">
          <li>
            <strong>Recite Surah al-Baqarah.</strong> The Prophet ﷺ said not to turn your houses into graveyards, and that Shaytan
            flees from the house in which Surah al-Baqarah is recited (Sahih Muslim 780).
          </li>
          <li>
            <strong>Say Bismillah when you enter and when you eat.</strong> When a person mentions Allah on entering the house and
            at the meal, Shaytan finds no lodging and no dinner there (Sahih Muslim 2018).
          </li>
          <li>
            <strong>Give salam as you walk in,</strong> even to your own family. The Quran calls it a greeting from Allah, blessed
            and good (Quran 24:61).
          </li>
          <li>
            <strong>Pray some of your prayers at home.</strong> The Prophet ﷺ told people to offer part of their voluntary prayer
            in their houses (Sahih al-Bukhari 432). Two rak&rsquo;at of thanks in a new room is a good way to begin.
          </li>
          <li>
            <strong>Make dua for the place.</strong> The Quran teaches the words of Nuh (peace be upon him), asking Allah for a
            blessed landing place (Quran 23:29), and the Prophet ﷺ taught a short dua of protection for whoever settles somewhere
            (Sahih Muslim 2708). Both are on our{" "}
            <Link href="/resources/duas/dua-for-new-home" className={link}>dua for a new home</Link> page with the Arabic and
            meaning.
          </li>
          <li>
            <strong>Be grateful.</strong> Allah promises more to those who give thanks (Quran 14:7).
          </li>
        </ul>

        <h2 className={h2}>Naye ghar mein Quran Khani karna kaisa hai? What scholars say</h2>
        <p>
          Everyone agrees that reciting the Quran in a house is good. The disagreement is about calling people together for it
          when you move in. It helps to know the range of views before you decide.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th scope="col" className={th}>View</th>
                <th scope="col" className={th}>What it says</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={td}>Cautious</td>
                <td className={td}>
                  A fatwa from Darul Uloom Deoband says a Quran Khani on moving in is not established. It advises two rak&rsquo;at
                  of nafl, dua, and reciting regularly yourself. Some Salafi scholars say the same, and add that doing it in the belief
                  that it is a Sunnah of moving house is an innovation.
                </td>
              </tr>
              <tr>
                <td className={td}>Permitted with conditions</td>
                <td className={td}>
                  Other Deobandi muftis allow the family to recite for barakah and to invite a few people, as long as nobody
                  treats it as necessary and nothing un-Islamic is added. A well-known Salafi fatwa also allows it when the aim is
                  to thank Allah, be good to relatives and encourage recitation.
                </td>
              </tr>
              <tr>
                <td className={td}>Encouraged</td>
                <td className={td}>
                  Scholars of the Barelvi (Ahl-e-Sunnat) tradition generally regard a gathering of recitation, dhikr, dua and a
                  shared meal as a praiseworthy custom.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          The common ground is wide. The gathering is not obligatory. It has no set day. It does not &ldquo;activate&rdquo; the
          house or cancel bad luck. A meal to thank Allah and feed people is allowed; classical jurists even had a name for the
          housewarming meal, <em>wakirah</em>. If you follow a particular scholar, ask them and act on the answer without looking
          down on a neighbour who does it differently.
        </p>

        <h2 className={h2}>What should you recite in a new house?</h2>
        <p>
          Surah al-Baqarah comes first, because it is the one recitation with a specific hadith about the home. It is long, about
          two and a half paras, so either share it between a few fluent reciters or read it yourself over several days. Ayat
          al-Kursi (Quran 2:255) is part of it.
        </p>
        <p>
          A full khatm, Surah Yaseen or Surah ar-Rahman are familiar choices at a Quran Khani. They are good recitation like any
          part of the Quran, but no text links them to a new house in particular. Our earlier article explains{" "}
          <Link href="/resources/what-is-quran-khani" className={link}>what a Quran Khani is</Link> and how the paras are usually
          shared.
        </p>

        <h2 className={h2}>How does the gathering usually run?</h2>
        <ol className="list-decimal ml-6">
          <li>Guests arrive after a prayer, often Asr or Maghrib, so nobody has to rush off for salah.</li>
          <li>The host says in a sentence why everyone is there: to thank Allah for the home and ask Him to bless it.</li>
          <li>Surah al-Baqarah or the chosen portion is recited, each person reading quietly at a pace they can manage correctly.</li>
          <li>One person makes dua aloud for the household, the neighbours, the sick and those who have died.</li>
          <li>Food is served if the family wishes. Tea and something simple is enough.</li>
        </ol>
        <p>An hour or two is usual. Speeding through pages to finish a khatm defeats the purpose.</p>

        <h2 className={h2}>Can it be a ladies-only gathering?</h2>
        <p>
          Yes, and in many homes it is. Women recite together, and one of them leads the dua. No male reciter is needed. According
          to the Hanafi school, which most families in India and Pakistan follow, a woman does not recite the Quran during her
          period; she can still come, listen, make dhikr and say ameen to the dua. If you would rather have a trained woman lead
          the recitation, ask for a female reciter when you book.
        </p>

        <h2 className={h2}>Can you do it yourselves, without inviting anyone?</h2>
        <p>
          You can, and every scholar quoted above would be comfortable with it. Read Surah al-Baqarah as a family over three or
          four evenings, let the children read the short surahs they know, pray two rak&rsquo;at and make dua together. A home
          where the Quran is read a little every day is better off than one that hosted a single large khatm and then fell
          silent.
        </p>

        <h2 className={h2}>A simple checklist for the day</h2>
        <ul className="list-disc ml-6">
          <li>Enter with Bismillah and salam, and read the dua for a new home.</li>
          <li>Decide where salah will be prayed and face a clean mat towards the qibla.</li>
          <li>Keep enough copies of the Quran, or the paras of Surah al-Baqarah, for those reciting.</li>
          <li>Invite the neighbours along with the relatives. It is the easiest introduction you will get.</li>
          <li>Give something in charity as thanks, however small.</li>
          <li>Keep the food modest and send a plate to anyone nearby who would welcome it.</li>
        </ul>

        <h2 className={h2}>What should you avoid?</h2>
        <ul className="list-disc ml-6">
          <li>
            <strong>Paying for &ldquo;ghar ki bandish&rdquo; removal.</strong> Anyone who tells you a new house is blocked or
            possessed, and then quotes a fee to open it, is selling fear. See our guide on{" "}
            <Link href="/resources/jadu-jinn-or-illness" className={link}>telling jadu and jinn apart from ordinary problems</Link>.
          </li>
          <li>
            <strong>Charms in the house.</strong> No amulets buried under the threshold, salt in the corners, lemons and chillies
            on the door or an animal slaughtered at the entrance to keep jinn away. Protection is asked from Allah.
          </li>
          <li>
            <strong>Date and direction worries.</strong> No day of the week or month is unlucky for moving.
          </li>
          <li>
            <strong>Treating the khatm as a requirement.</strong> A delayed or skipped Quran Khani puts the family in no danger.
          </li>
          <li>
            <strong>Show.</strong> Borrowing money for catering, or inviting only those who impress, takes away from what the day
            is for.
          </li>
        </ul>

        <h2 className={h2}>How does booking through Najoomi work?</h2>
        <p>
          Some families have just moved to a city where they know nobody, or do not have enough fluent readers at home. Najoomi
          arranges{" "}
          <Link href="/services/quran-khani-and-recitation" className={link}>Quran Khani online</Link> with huffaz and qaris. You
          tell us the occasion and the names to include in the dua, choose a full khatm or selected surahs such as Surah
          al-Baqarah, and join the recitation and dua live from your new home. A recording can be shared with relatives who could
          not join, and women reciters are available for ladies-only gatherings.
        </p>
        <p>
          To start, open the service page and book a consultation, or send us a message with your date. The recitation is
          held online, by video call or by audio call if you prefer. Najoomi does not send reciters to homes, so it works
          the same way in any city.
          A recitation is an act of worship and a request to Allah. It is not a guarantee about how life in the house will go.
        </p>
      </>
    ),
  }),

  makeArticle({
    id: "dream-meanings-in-islam",
    title: "Khwab Ki Tabeer: Can You Look Up a Dream's Meaning in Islam?",
    description:
      "Khwab ki tabeer in Islam: why one symbol has no single meaning, what snakes, teeth and the deceased may point to, and when a dream should simply be left alone.",
    date: "2026-12-26",
    image: "/services/dream-interpretation.jpg",
    category: "Dreams, Sunnah, Islamic Traditions",
    keywords:
      "khwab ki tabeer, khwab ki tabeer in islam, dream meaning in islam, khwab mein saanp dekhna in islam, khwab me dant tutna, khwab mein marhoom ko dekhna, din me khwab dekhna kaisa hai, ibn sirin dream interpretation, teeth falling dream islam",
    faqs: [
      {
        question: "Khwab ki tabeer kaise maloom karein?",
        answer:
          "Not from a list of symbols. Classical interpreters looked at the dreamer's life, faith and worries before the symbol. If a calm, clear dream stays with you, describe it to one knowledgeable person you trust. If it was frightening or muddled, the Sunnah is to seek refuge in Allah and leave it.",
      },
      {
        question: "Khwab mein saanp dekhna kaisa hai in Islam?",
        answer:
          "Books of interpretation usually link a snake to an enemy or hidden hostility, and killing it to being safe from that harm. This is a possibility and not a verdict. A snake is also one of the most ordinary fear images, and a frightening dream cannot harm you.",
      },
      {
        question: "Khwab me dant tutna: what does teeth falling out mean in Islam?",
        answer:
          "Interpreters commonly connected teeth with family members, and the books disagree on whether a falling tooth is loss or gain. It is also a very common anxiety dream. It does not predict a death in the family.",
      },
      {
        question: "Khwab mein marhoom ko dekhna: what does seeing a dead relative mean?",
        answer:
          "Most often it reflects how much you miss them. Many scholars treat it as a good reason to make dua and give charity on their behalf. The dream does not create an obligation, and nothing a deceased person says in a dream is binding on you.",
      },
      {
        question: "Din me khwab dekhna kaisa hai? Does a daytime dream count?",
        answer:
          "Yes, the time of day makes no difference to whether a dream can be true. Imam al-Bukhari reports from Ibn Sirin that a dream seen by day is like a dream seen by night, and the Prophet ﷺ saw a true dream during a daytime rest.",
      },
      {
        question: "Did Ibn Sirin write the dream interpretation book sold in his name?",
        answer:
          "It is not established that he did. Ibn Sirin was a real and respected interpreter, but early biographers do not mention him writing a book, and the works printed under his name were compiled later. Online dream dictionaries mostly copy those lists.",
      },
    ],
    contentBody: (
      <>
        <p>
          You cannot reliably find a <strong>khwab ki tabeer</strong> by looking up a symbol. The scholars known for interpreting
          dreams read the person first and the symbol second, so the same snake, tooth or river meant different things for
          different dreamers. Most dreams carry no message at all, a bad dream cannot harm you, and no dream can tell you what you
          must do.
        </p>

        <h2 className={h2}>Why does the same dream mean different things for different people?</h2>
        <p>
          The Quran shows it. In prison, Yusuf (peace be upon him) was told two dreams and gave two very different readings, one
          of release and one of death (Quran 12:36&ndash;41). When the king described his seven cows, his own advisers dismissed
          it as muddled dreams, and Yusuf read it as seven years of plenty followed by seven hard years (Quran 12:43&ndash;49).
          The meaning was never sitting in the image for anyone to pick up.
        </p>
        <p>
          The Prophet ﷺ interpreted milk he drank in a dream as knowledge (Sahih al-Bukhari 82) and shirts of different lengths as
          people&rsquo;s religion (Sahih al-Bukhari 23). Later interpreters worked the same way, drawing on the Quran, the Sunnah,
          Arabic idiom and what they knew of the dreamer.
        </p>
        <p>
          A story often retold about Muhammad Ibn Sirin (d. 110 AH) makes the point. Two men each told him they had dreamt of
          calling the adhan. He told one that he would perform Hajj, and warned the other about theft. The first man had the look
          of someone righteous, and the verse that came to mind was &ldquo;proclaim the Hajj to the people&rdquo; (Quran 22:27).
          The second did not, and the verse was the caller who cried out, &ldquo;O caravan, you are thieves&rdquo; (Quran 12:70).
          The story appears in later books and we could not trace it to an early source, but it describes the method accurately.
        </p>
        <p>
          Even an expert can be wrong. Abu Bakr (may Allah be pleased with him) once interpreted a dream in front of the Prophet
          ﷺ, who told him he was right in part and mistaken in part (Sahih al-Bukhari 7046). An interpretation is an informed
          opinion. It is not revelation.
        </p>

        <h2 className={h2}>Did Ibn Sirin really write the famous dream dictionary?</h2>
        <p>
          Ibn Sirin was a scholar of Basra from the generation after the Companions, a careful narrator of hadith, and widely
          respected for interpreting dreams. His name appears in the chain of the hadith on dreams in Sahih al-Bukhari 7017. The
          books sold as &ldquo;Ibn Sirin&rsquo;s dream interpretation&rdquo; are a different matter. Biographers such as
          al-Dhahabi and Ibn Kathir describe his life without mentioning any such book, and researchers point out that the
          printed text quotes people who lived well after he died. It was compiled later and his name was attached to it.
        </p>
        <p>
          This matters because most &ldquo;khwab ki tabeer&rdquo; websites and apps copy their lists from those books. The lists
          tell you what some later interpreters associated with a symbol. They do not tell you what your dream means.
        </p>

        <h2 className={h2}>What do commonly searched dreams mean?</h2>
        <p>
          With that warning in place, here is what the classical books tend to say about the dreams people search for most, and
          what to weigh against it.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                <th scope="col" className={th}>Dream</th>
                <th scope="col" className={th}>What the books associate with it</th>
                <th scope="col" className={th}>Keep in mind</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={td}>A snake</td>
                <td className={td}>An enemy or hidden hostility; killing it is read as safety from that harm.</td>
                <td className={td}>It is one of the most ordinary fear images. Do not start suspecting relatives because of it.</td>
              </tr>
              <tr>
                <td className={td}>Teeth breaking or falling</td>
                <td className={td}>Family members. The books disagree on whether a lost tooth is loss or gain.</td>
                <td className={td}>A very common dream when you are under stress. It does not predict a death.</td>
              </tr>
              <tr>
                <td className={td}>A deceased relative</td>
                <td className={td}>Often your own longing; many scholars take it as a reminder to make dua and give charity for them.</td>
                <td className={td}>The dream creates no duty, and words spoken by the deceased in it are not binding.</td>
              </tr>
              <tr>
                <td className={td}>Milk</td>
                <td className={td}>Knowledge, and the natural way of faith. This one has a basis in hadith (Sahih al-Bukhari 82, 3394).</td>
                <td className={td}>Those were dreams of the Prophet ﷺ. Yours may simply reflect what you had before bed.</td>
              </tr>
              <tr>
                <td className={td}>Water</td>
                <td className={td}>Clear water with lawful provision and a good life; murky or flooding water with a trial.</td>
                <td className={td}>The details and how you felt change the reading completely.</td>
              </tr>
              <tr>
                <td className={td}>Stealing, or being robbed</td>
                <td className={td}>No agreed meaning. Different books give opposite readings.</td>
                <td className={td}>Doing wrong in a dream is not a sin and does not mean you will do it awake.</td>
              </tr>
              <tr>
                <td className={td}>Death, your own or someone else&rsquo;s</td>
                <td className={td}>Usually read as a change or an ending in one part of life.</td>
                <td className={td}>No one knows when or where a soul will die except Allah (Quran 31:34).</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          On dreams of doing something wrong: the Prophet ﷺ said that a sleeping person&rsquo;s actions are not recorded until
          they wake (Sunan Abi Dawud 4398). You are not accountable for a dream, and it is not a forecast of your character.
        </p>
        <p>
          On the deceased: the Prophet ﷺ said that a righteous child&rsquo;s dua continues to benefit a parent after death (Sahih
          Muslim 1631). So praying for them is always worthwhile, whether or not you dreamt of them.
        </p>

        <h2 className={h2}>Does a dream predict the future or tell you what to do?</h2>
        <p>
          True dreams exist. The Prophet ﷺ said that what remains of prophethood is glad tidings, meaning the good dream (Sahih
          al-Bukhari 6990). But you cannot know in advance which dream is one of them, and most are the mind replaying the day or
          Shaytan trying to upset you. Our article on the{" "}
          <Link href="/resources/types-of-dreams-in-islam" className={link}>three types of dreams in Islam</Link> covers how they
          differ.
        </p>
        <p>
          Scholars agree that the dream of anyone other than a prophet establishes no ruling. It cannot make something halal,
          haram or obligatory. In practice this means you should not turn down a proposal, leave a job, accuse a person or send
          money to anyone because of a dream. A decision still needs thought, advice from people who know you, and{" "}
          <Link href="/resources/istikhara-ka-tarika" className={link}>Istikhara</Link>, which is a prayer for guidance and does
          not depend on seeing a dream.
        </p>

        <h2 className={h2}>Does a dream seen in the daytime count?</h2>
        <p>
          The time makes no difference. Imam al-Bukhari gives a chapter of his Sahih to daytime dreams and opens it with Ibn
          Sirin&rsquo;s words that a dream by day is like a dream by night. The hadith he places under it is of the Prophet ﷺ
          resting during the day in the house of Umm Haram and waking up smiling at what he had seen (Sahih al-Bukhari 7001). A
          dream in an afternoon nap is judged like any other.
        </p>
        <p>
          The same goes for a dream that arrives after years of remembering none. People dream on most nights and forget nearly
          all of it. Remembering one after a long gap usually means you woke at the right moment, not that the dream is special.
        </p>

        <h2 className={h2}>Who should you tell about a dream?</h2>
        <p>
          Very few people. Yaqub (peace be upon him) told his son not to relate his dream to his brothers (Quran 12:5). The
          Prophet ﷺ said a dream should be discussed only with someone wise or someone who loves you (Jami at-Tirmidhi 2278). A
          bad dream should be told to no one, and then it will not harm you (Sahih al-Bukhari 7044). When a man described a
          gruesome dream of his own head being cut off, the Prophet ﷺ told him not to report how Shaytan toys with him in his
          sleep (Sahih Muslim 2268).
        </p>
        <p>
          Describe a dream exactly as it was. Adding details to make it more impressive is a serious matter (Sahih al-Bukhari
          7042). Ibn Sirin himself is reported to have told a worried dreamer to fear Allah while awake, because what he saw
          asleep would not hurt him.
        </p>

        <h2 className={h2}>When is a bad dream worth mentioning to a doctor?</h2>
        <p>
          Occasional nightmares are part of ordinary sleep. They are more likely when you are overtired, unwell, stressed or
          anxious, and some medicines can bring them on. The NHS advises seeing a doctor if you have regular nightmares that are
          affecting your sleep and everyday life, or nightmares that began after a frightening or traumatic event. Talking
          therapies such as CBT help many people with frequent nightmares. A child who wakes screaming without remembering why may
          be having night terrors, which are a sleep pattern and not a spiritual problem.
        </p>
        <p>
          Seeking refuge in Allah before sleep and seeing a doctor go together. If poor sleep comes with low mood or constant
          worry, our <Link href="/services/islamic-counseling" className={link}>Islamic counseling</Link> sessions are a private
          place to talk it through, and you can read{" "}
          <Link href="/resources/how-online-islamic-counseling-works" className={link}>how an online session works</Link> first.
        </p>

        <h2 className={h2}>When is it reasonable to ask for an interpretation?</h2>
        <p>
          When a dream was calm and clear, has stayed with you, and you would like a knowledgeable person&rsquo;s view of it.
          Najoomi&rsquo;s{" "}
          <Link href="/services/islamic-dream-interpretation" className={link}>Islamic dream interpretation</Link> service is a
          private conversation in which the interpreter asks about you as well as the dream, and says so plainly when a
          dream looks like the mind at work. Whatever you are told is a considered opinion. It is not a prediction, and it should never
          be the only reason for a decision.
        </p>
      </>
    ),
  }),
];
