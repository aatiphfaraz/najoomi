import React from "react";
import Link from "next/link";

const h2 = "text-xl sm:text-2xl text-[#15577a] font-bold mt-8 mb-3";
const link = "text-[#15577a] font-semibold underline underline-offset-4 decoration-[#fde68a]";
const th = "border border-[#b6894a]/30 px-3 py-2 text-left bg-[#fcf8ef] text-[#15577a]";
const td = "border border-[#b6894a]/20 px-3 py-2 align-top";

/**
 * In-depth sections appended to the service pages that bring the most search
 * traffic. Keyed by service id.
 */
export const serviceExtras: Record<string, React.ReactNode> = {
  "ilm-e-adad": (
    <div className="mt-10">
      <h2 className={h2}>Ilm ul Adad explained: the Abjad system</h2>
      <p>
        Ilm-e-Adad, also written <strong>Ilm ul Adad</strong> or Ilm al-Adad (علم الاعداد), literally means &ldquo;the knowledge of numbers&rdquo;.
        It rests on the <strong>Abjad numerals</strong>, a system in which each of the 28 Arabic letters carries a fixed value:
        Alif is 1, Ba is 2, Jim is 3, and so on up to Ghayn at 1000. Long before modern digits were common, this was an ordinary way of
        writing numbers. Muslim historians and poets used it to hide a date inside a line of verse, a device known as a chronogram.
      </p>
      <p>
        The <strong>Adad</strong> of a word is the sum of its letters. That is why <span dir="rtl">بسم الله الرحمن الرحيم</span> is associated
        with <strong>786</strong>, the name Allah (<span dir="rtl">الله</span>) with 66, and Muhammad (<span dir="rtl">محمد</span>) with 92.
      </p>

      <h2 className={h2}>How Ilm ul Adad is calculated by name and date of birth</h2>
      <ol className="list-decimal ml-6">
        <li>The name is written in Arabic or Urdu script, exactly as it is spelled.</li>
        <li>Each letter is given its Abjad value and the values are added. This total is the name&rsquo;s Adad.</li>
        <li>The digits of the total are added until a single digit from 1 to 9 remains, called the root number.</li>
        <li>For the date of birth, every digit of the day, month and year is added and reduced the same way.</li>
      </ol>
      <p>
        For example, <span dir="rtl">علي</span> (Ali) is Ayn 70 + Lam 30 + Ya 10 = 110, and 1 + 1 + 0 gives a root number of 2.
        You can try this yourself with our free{" "}
        <Link href="/tools/ilm-ul-adad-calculator" className={link}>Ilm ul Adad calculator by name and date of birth</Link>,
        which also includes a name compatibility check for marriage.
      </p>

      <h2 className={h2}>What people use Ilm-e-Adad for</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr>
              <th scope="col" className={th}>Use</th>
              <th scope="col" className={th}>What is looked at</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className={td}>Understanding yourself</td><td className={td}>Your name number and birth number, read together as a prompt for self-reflection.</td></tr>
            <tr><td className={td}>Marriage compatibility</td><td className={td}>The Adad of both names, often with the mothers&rsquo; names, compared for temperament.</td></tr>
            <tr><td className={td}>Choosing a baby name</td><td className={td}>The meaning of the name first, then its Adad. See our <Link href="/services/baby-naming" className={link}>baby naming service</Link>.</td></tr>
            <tr><td className={td}>Naming a business or home</td><td className={td}>The Adad of the proposed name alongside its meaning and how it sounds.</td></tr>
          </tbody>
        </table>
      </div>

      <h2 className={h2}>Ilm-e-Adad, Ilm-e-Jafr, Ilm-e-Ramal and Ilm-e-Najoom: the difference</h2>
      <ul className="list-disc ml-6">
        <li><strong>Ilm-e-Adad</strong> works with the number values of letters and names.</li>
        <li><strong>Ilm-e-Jafr</strong> is a wider letter-and-number discipline that builds on the same Abjad values.</li>
        <li><strong><Link href="/services/ilm-e-ramal" className={link}>Ilm-e-Ramal</Link></strong> uses patterns of dots and figures rather than letters.</li>
        <li><strong>Ilm-e-Najoom</strong> is astrology, the reading of stars and planets, which Najoomi does not offer as prediction.</li>
      </ul>

      <h2 className={h2}>Is Ilm-e-Adad permissible? An honest note</h2>
      <p>
        The Abjad numerals themselves are neutral: they are a way of writing numbers. Scholars differ about using them for spiritual
        reflection, and there is agreement that <strong>claiming knowledge of the unseen or predicting the future is not allowed</strong>,
        because that knowledge belongs to Allah alone. For this reason a Najoomi reading never tells you what &ldquo;will&rdquo; happen.
        It offers a structured way to reflect on your name, your tendencies and your decisions, and it always sits beside dua,{" "}
        <Link href="/services/istikhara-guidance" className={link}>Istikhara</Link> and sincere effort.
      </p>

      <h2 className={h2}>What happens in a Najoomi Ilm-e-Adad session</h2>
      <ol className="list-decimal ml-6">
        <li>You share your name as written in Arabic or Urdu, your date of birth and the question on your mind.</li>
        <li>The practitioner calculates your numbers and explains what each is traditionally associated with.</li>
        <li>You discuss your situation, whether that is a proposal, a name or a decision, in a private online session.</li>
        <li>You leave with practical advice and relevant duas, not a prediction.</li>
      </ol>
    </div>
  ),

  "quran-khani-and-recitation": (
    <div className="mt-10">
      <h2 className={h2}>What is Quran Khani?</h2>
      <p>
        <strong>Quran Khani</strong> (قرآن خوانی), also written Qurankhani or Quran Khwani, is a Persian-Urdu term meaning
        &ldquo;reading the Quran&rdquo;. In South Asia it refers to a gathering in which the Quran is recited, often completed from
        cover to cover (a <em>khatm</em>), followed by a collective dua. Families arrange it to seek Allah&rsquo;s mercy and barakah,
        to pray for someone who is ill, or to make dua for a relative who has passed away.
      </p>

      <h2 className={h2}>When do people arrange a Quran Khani?</h2>
      <ul className="list-disc ml-6">
        <li>Moving into a new home or opening a shop or office</li>
        <li>Illness, hardship or a difficult period in the family</li>
        <li>After a death, to make dua for the deceased (often called <em>Isal-e-Sawab</em>)</li>
        <li>Before a nikah, a journey, Hajj or Umrah</li>
        <li>In Ramadan, or simply to fill the home with recitation</li>
      </ul>
      <p>
        There is no fixed day in the Shariah on which a Quran Khani must be held. Any time is suitable, and tying it to a particular
        date is a matter of custom rather than obligation.
      </p>

      <h2 className={h2}>What is recited</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr>
              <th scope="col" className={th}>Format</th>
              <th scope="col" className={th}>What it involves</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className={td}>Complete khatm</td><td className={td}>All 30 paras are recited, usually shared between several reciters so it finishes in one sitting.</td></tr>
            <tr><td className={td}>Selected surahs</td><td className={td}>Commonly Surah Yaseen, Surah Ar-Rahman, Surah Al-Mulk and Surah Al-Baqarah.</td></tr>
            <tr><td className={td}>Recitation for protection</td><td className={td}>Ayat al-Kursi and the last three surahs, with dua for the household.</td></tr>
            <tr><td className={td}>Closing dua</td><td className={td}>A collective supplication for the family, the sick and the deceased.</td></tr>
          </tbody>
        </table>
      </div>

      <h2 className={h2}>Quran Khani at home</h2>
      <p>If you are arranging a Quran Khani at home, a simple way to prepare is:</p>
      <ol className="list-decimal ml-6">
        <li><strong>Set your intention.</strong> Decide why you are holding it, and keep the intention for Allah alone.</li>
        <li><strong>Choose what will be recited.</strong> A full khatm, or particular surahs.</li>
        <li><strong>Prepare a clean, quiet space,</strong> with copies of the Quran or separate paras for each reciter.</li>
        <li><strong>Invite people who can recite correctly,</strong> and keep the gathering simple.</li>
        <li><strong>Close with dua,</strong> then serve whatever food is easy. Feeding guests is a kindness, not a condition.</li>
      </ol>

      <h2 className={h2}>Online Quran Khani with Najoomi</h2>
      <p>
        Many families cannot gather enough reciters, or live far from relatives. Najoomi arranges Quran Khani online with qualified
        huffaz and qaris. You tell us the occasion and the names to include in the dua, choose a full khatm or selected surahs, and
        join the recitation and dua live from home. A recording can be shared so relatives abroad can take part.
      </p>

      <h2 className={h2}>Etiquette of a Quran Khani</h2>
      <ul className="list-disc ml-6">
        <li>Be in wudu, and recite with tajweed at an unhurried pace rather than rushing to finish.</li>
        <li>Listen attentively when others recite, and avoid side conversations.</li>
        <li>Keep it free of show, extravagance and anything that distracts from the Quran.</li>
        <li>Follow the recitation with action: pray, give charity, and keep reading the Quran afterwards.</li>
      </ul>

      <h2 className={h2}>Is Quran Khani allowed in Islam?</h2>
      <p>
        Reciting the Quran and making dua are acts of worship by agreement, and their reward is immense. Scholars have differed on
        two points connected to Quran Khani: whether the reward of recitation reaches the deceased, and whether holding organised
        gatherings on set days has a basis in the Sunnah. Many scholars of the Hanafi and Hanbali schools hold that the reward can be
        gifted to the deceased; others restrict this to what is explicitly reported, such as dua and charity. All agree that it should
        not be treated as obligatory, tied to fixed days as a religious requirement, or turned into a display. If you are unsure, ask a
        scholar you trust. Our practitioners are happy to discuss this before you book.
      </p>
      <p>
        If you are going through illness or distress, you may also find our{" "}
        <Link href="/services/personalised-dua-and-quranic-healing" className={link}>personalised dua and Quranic healing</Link> and{" "}
        <Link href="/services/rohani-requests" className={link}>Roohani requests</Link> helpful.
      </p>
    </div>
  ),

  "islamic-dream-interpretation": (
    <div className="mt-10">
      <h2 className={h2}>The three types of dreams in Islam</h2>
      <p>
        The Prophet ﷺ taught that dreams are of three kinds, as reported in Sahih al-Bukhari and Sahih Muslim:
      </p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr>
              <th scope="col" className={th}>Type</th>
              <th scope="col" className={th}>Source</th>
              <th scope="col" className={th}>What to do</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className={td}><strong>Ru&rsquo;ya</strong> (true or good dream)</td>
              <td className={td}>From Allah. Clear, calm and remembered well.</td>
              <td className={td}>Thank Allah and share it only with someone you trust.</td>
            </tr>
            <tr>
              <td className={td}><strong>Hulm</strong> (bad dream)</td>
              <td className={td}>From Shaytan, meant to frighten or sadden.</td>
              <td className={td}>Seek refuge in Allah and do not tell anyone. It cannot harm you.</td>
            </tr>
            <tr>
              <td className={td}><strong>Hadith an-nafs</strong> (self-talk)</td>
              <td className={td}>From your own mind: worries, wishes and the day&rsquo;s events.</td>
              <td className={td}>No interpretation is needed.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Most dreams fall into the third kind. Part of an interpreter&rsquo;s job is to tell you honestly when a dream does not carry a
        message at all.
      </p>

      <h2 className={h2}>What to do after a bad dream</h2>
      <p>The Sunnah gives clear steps for a disturbing dream:</p>
      <ol className="list-decimal ml-6">
        <li>Say <em>A&rsquo;udhu billahi min ash-shaytan ir-rajim</em>, seeking refuge in Allah from Shaytan and from the evil of the dream.</li>
        <li>Spit lightly (dry) to your left three times.</li>
        <li>Turn over to your other side.</li>
        <li>Get up and pray if you wish.</li>
        <li>Do not relate the dream to anyone.</li>
      </ol>

      <h2 className={h2}>What to do after a good dream</h2>
      <ul className="list-disc ml-6">
        <li>Praise and thank Allah for it.</li>
        <li>Take it as glad tidings, without becoming proud or careless.</li>
        <li>Tell it only to those who love you or to a person of knowledge.</li>
      </ul>

      <h2 className={h2}>Common dream themes and how they are traditionally read</h2>
      <p>
        Classical works of dream interpretation, including those attributed to Imam Ibn Sirin (rahimahullah), list meanings for many
        symbols. These are starting points, not fixed answers: the same symbol can mean different things for different people.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr>
              <th scope="col" className={th}>Dream</th>
              <th scope="col" className={th}>Often associated with</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className={td}>Clear, calm water</td><td className={td}>Knowledge, purity and lawful provision. Murky or flooding water may point to trial.</td></tr>
            <tr><td className={td}>A snake</td><td className={td}>An enemy or a hidden harm; overcoming it is read as safety from that harm.</td></tr>
            <tr><td className={td}>Flying</td><td className={td}>Travel, a rise in status, or a wish to escape a situation.</td></tr>
            <tr><td className={td}>Teeth falling out</td><td className={td}>Concern for family members or relatives, or anxiety about loss.</td></tr>
            <tr><td className={td}>A deceased relative</td><td className={td}>Often your own longing for them; a reminder to make dua and give charity on their behalf.</td></tr>
            <tr><td className={td}>Death</td><td className={td}>Frequently a change or an ending in one part of life, not a literal death.</td></tr>
            <tr><td className={td}>The Kaaba or praying</td><td className={td}>Guidance, safety and closeness to Allah.</td></tr>
            <tr><td className={td}>Rain</td><td className={td}>Mercy and relief after difficulty.</td></tr>
          </tbody>
        </table>
      </div>

      <h2 className={h2}>Why a dream dictionary is not enough</h2>
      <p>
        Scholars of interpretation looked at who the dreamer was before looking at the symbol. The same dream was explained differently
        for a trader and a student, for someone pious and someone neglectful, for summer and winter. A sound interpretation considers:
      </p>
      <ul className="list-disc ml-6">
        <li>Your circumstances, worries and state of faith at the time</li>
        <li>How the dream felt: peaceful, frightening or confused</li>
        <li>The time you saw it; dreams close to Fajr were considered more likely to be true</li>
        <li>Whether the symbols appear in the Quran or Sunnah, and how they are used there</li>
      </ul>

      <h2 className={h2}>Who should interpret your dream?</h2>
      <p>
        The Prophet ﷺ advised sharing a dream only with someone knowledgeable or someone who wishes you well, because a careless
        interpretation can cause needless fear. Najoomi&rsquo;s interpreters base their reading on the Quran, authentic hadith and the
        classical tradition, and they will tell you plainly when a dream is simply the mind at work.
      </p>

      <h2 className={h2}>How to prepare for a dream interpretation session</h2>
      <ol className="list-decimal ml-6">
        <li>Write the dream down as soon as you wake, with as much detail as you remember.</li>
        <li>Note when you saw it and how you felt on waking.</li>
        <li>Mention anything significant happening in your life right now.</li>
        <li>Tell the interpreter if it is a dream that keeps coming back.</li>
      </ol>
      <p>
        A dream is never a basis for a religious ruling or a major decision on its own. If your dream relates to a choice you are facing,
        combine it with <Link href="/services/istikhara-guidance" className={link}>Istikhara</Link> and consultation.
      </p>
    </div>
  ),
};
