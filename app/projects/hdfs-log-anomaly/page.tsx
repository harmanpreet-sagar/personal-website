import type { Metadata } from 'next'
import Image from 'next/image'
import BackgroundElements from '@/components/BackgroundElements'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'HDFS log anomaly detection case study | Harmanpreet Singh Sagar',
  description:
    'A course project comparing supervised and unsupervised anomaly detection on 575k HDFS log sessions: how I built and tuned a DeepLog-style LSTM, measured how sure we could be of the results, and found where each model fails.',
}

const stats = [
  { value: '575k', label: 'HDFS block sessions, 2.93% anomalous' },
  { value: '0.613', label: 'LSTM test F1 after H100 tuning, up from 0.553' },
  { value: '3.7x', label: 'F1 versus the original DeepLog rule' },
  { value: '1', label: 'miss shared by the two unsupervised models' },
]

const results = [
  { model: 'Majority class (always normal)', kind: 'Baseline', f1: '0.000', prauc: '0.029' },
  { model: 'Logistic regression', kind: 'Supervised', f1: '0.993', prauc: '0.997' },
  { model: 'XGBoost', kind: 'Supervised', f1: '0.998', prauc: '1.000' },
  { model: 'Isolation Forest', kind: 'Unsupervised', f1: '0.811', prauc: '0.830' },
  { model: 'DeepLog-style LSTM (mine)', kind: 'Unsupervised', f1: '0.613', prauc: '0.506' },
  { model: 'Same LSTM, original top-k rule', kind: 'Unsupervised', f1: '0.165', prauc: '0.097' },
]

const intervals = [
  { model: 'Logistic regression', f1: '0.993 [0.991, 0.995]', prauc: '0.997 [0.996, 0.999]' },
  { model: 'XGBoost', f1: '0.998 [0.997, 0.999]', prauc: '1.000 [1.000, 1.000]' },
  { model: 'Isolation Forest', f1: '0.811 [0.801, 0.821]', prauc: '0.830 [0.818, 0.842]' },
  { model: 'DeepLog-style LSTM', f1: '0.613 [0.602, 0.624]', prauc: '0.506 [0.490, 0.524]' },
]

function Figure({ src, alt, caption, width, height }: { src: string; alt: string; caption: string; width: number; height: number }) {
  return (
    <figure className="cs-figure">
      <Image src={src} alt={alt} width={width} height={height} sizes="(max-width: 900px) 100vw, 560px" style={{ maxWidth: 560, margin: '0 auto' }} />
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

export default function HdfsCaseStudy() {
  return (
    <>
      <BackgroundElements />
      <header className="cs-topbar">
        <a href="/" className="logo">Harmanpreet Singh Sagar</a>
        <a href="/#projects" className="cs-back">&larr; All projects</a>
      </header>

      <main className="container cs">
        <p className="cs-kicker">Case study &middot; HDFS Log Anomaly Detection &middot; SFWRENG 4AL3, Fall 2026</p>
        <h1 className="cs-title">Do you need labels to catch a failing server?</h1>
        <p className="cs-lede">
          Distributed systems log everything, and when something breaks, the clue is somewhere in millions
          of lines. Labelling which sessions went wrong is slow and expensive, so our three-person team asked
          whether models that learn without labels can catch failures as well as models that need them. We
          compared four models on the same data and the same split. Aditya Tripuraneni built the shared
          pipeline, logistic regression and XGBoost; Vanessa Lai built Isolation Forest and the significance
          tests. My part was the fourth model, a DeepLog-style LSTM, plus the confidence intervals for all
          four and the team&rsquo;s error analysis.
        </p>

        <div className="cs-actions">
          <a
            href="https://github.com/Aditya-Tripuraneni/ml-log-anomaly-hdfs"
            className="project-link-btn project-link-github"
            target="_blank"
            rel="noopener noreferrer"
          >
            Code on GitHub
          </a>
        </div>

        <div className="cs-stats">
          {stats.map((s) => (
            <div key={s.label} className="cs-stat">
              <span className="cs-stat-value">{s.value}</span>
              <span className="cs-stat-label">{s.label}</span>
            </div>
          ))}
        </div>

        <section className="cs-section">
          <h2>1. The data</h2>
          <p>
            We used Loghub&rsquo;s HDFS dataset: 11.2 million log lines from a 203-node Hadoop cluster, grouped
            into 575,061 block sessions, each a time-ordered list of up to 29 event types. A healthy session
            follows a regular lifecycle: a block is allocated, received by three servers, recorded once per
            copy, then deleted, so most events repeat three times. Only 2.93% of sessions are anomalous, which
            means a model that calls everything normal is 97% accurate and catches nothing. So we scored every
            model on precision, recall, F1 and the area under the precision-recall curve (PR-AUC) for the
            anomalous class, with each threshold chosen on validation and used once on test.
          </p>
        </section>

        <section className="cs-section">
          <h2>2. An LSTM that reads sessions in order</h2>
          <p>
            The other three models see each session as a bag of event counts. Mine reads the events in order,
            the way DeepLog does: an LSTM learns, from all the training sessions and without ever seeing a
            label, to predict the next event from the events before it. Each event type gets a learned 16-number embedding, and
            an extra token covers event types never seen in training.
          </p>
          <p>
            Two design choices mattered most. First, I added an <strong>end-of-session token</strong>, so the
            model learns when a session should stop. A session like <code>[E22, E5]</code> looks fine event by
            event; it is only wrong because it ends too early. Removing the token dropped validation F1 from
            0.561 to 0.500 and PR-AUC from 0.469 to 0.353 on the earlier model.
          </p>
          <p>
            Second, the <strong>session score</strong>. The original DeepLog flags a session when a real next
            event is not among the model&rsquo;s top <em>k</em> guesses. I score a session by its single most
            surprising event instead (the lowest probability the model gave to anything that actually
            happened). On the same trained model, the top-k rule reaches an F1 of 0.165 and my score 0.613,
            3.7 times higher. The reason: rare error events often still rank in the top five guesses even when
            the model gives them very little probability, so top-k lets them through.
          </p>
        </section>

        <section className="cs-section">
          <h2>3. From a laptop to an H100</h2>
          <p>
            For the progress report I trained on a random 50,000-session subset, because a laptop CPU took 272
            seconds even for that. The subset also happened to miss one of the 29 event types, which the model
            then treated as extremely surprising. For the final report I moved training to one NVIDIA H100 on
            the department&rsquo;s shared GPU server, with an unattended setup-and-run kit, and trained on all
            402,541 training sessions. Training takes 182 seconds and sees every event type.
          </p>
          <p>
            That made a proper search possible: windows of 5, 10 and 20 previous events, hidden sizes of 32,
            64 and 128, one or two layers, 18 settings chosen by validation PR-AUC. Window length mattered most
            (every 5-event window scored 0.37 to 0.40, against 0.47 to 0.51 for 10 and 20), because with only
            five events of history the model cannot tell which copy of the block an event belongs to. Hidden
            size barely mattered and a second layer did not help. The best setting, a 20-event window and one
            128-unit layer, lifted test F1 from 0.553 to 0.613 and PR-AUC from 0.472 to 0.506.
          </p>
          <Figure
            src="/images/projects/hdfs-lstm-confusion.webp"
            alt="Confusion matrix for the DeepLog LSTM on the test set: 109,230 normal sessions correct, 2,415 false alarms, 810 missed anomalies, 2,558 anomalies caught"
            caption="The tuned LSTM on the 115,013 test sessions: it catches 76% of anomalies, but raises 2,415 false alarms doing it."
            width={1040}
            height={960}
          />
        </section>

        <section className="cs-section">
          <h2>4. How the four models compare</h2>
          <div className="cs-table-wrap">
            <table className="cs-table">
              <thead>
                <tr>
                  <th scope="col">Model</th>
                  <th scope="col">Type</th>
                  <th scope="col">Test F1</th>
                  <th scope="col">Test PR-AUC</th>
                </tr>
              </thead>
              <tbody>
                {results.map((r) => (
                  <tr key={r.model}>
                    <td>{r.model}</td>
                    <td>{r.kind}</td>
                    <td>{r.f1}</td>
                    <td>{r.prauc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            The honest headline: on this dataset, labels win by a wide margin, and my LSTM is the weakest of the
            four. HDFS is extremely repetitive (99.94% of test sessions have an event-count pattern that also
            appears in training), which makes it easy for supervised count models. With labels, a model only
            has to learn that a session with exactly three copies of an event is healthy and anything else is
            not.
          </p>
          <p>
            I also checked how much to trust my own number. Over 5-fold cross-validation the LSTM averages an
            F1 of 0.555 &plusmn; 0.020, lower than on our fixed split, and its chosen threshold jumps between
            folds, because many normal and anomalous sessions get similar scores. Our single split turned out to
            be a favourable one for it, and the report says so.
          </p>
        </section>

        <section className="cs-section">
          <h2>5. How sure can we be?</h2>
          <p>
            Vanessa&rsquo;s McNemar tests show the supervised models are significantly more accurate, but not by
            how much. So I added 95% confidence intervals for every model: 1,000 resamples of the test set,
            drawn separately from normal and anomalous sessions so each keeps the 2.93% rate, with each
            model&rsquo;s threshold held fixed. For the supervised-minus-unsupervised gaps, both models are scored
            on the same resampled sessions each time.
          </p>
          <div className="cs-table-wrap">
            <table className="cs-table">
              <thead>
                <tr>
                  <th scope="col">Model</th>
                  <th scope="col">F1 [95% interval]</th>
                  <th scope="col">PR-AUC [95% interval]</th>
                </tr>
              </thead>
              <tbody>
                {intervals.map((r) => (
                  <tr key={r.model}>
                    <td>{r.model}</td>
                    <td>{r.f1}</td>
                    <td>{r.prauc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            None of the gaps comes close to zero: the smallest, XGBoost over Isolation Forest, is at least 0.176
            in F1. The unsupervised intervals are about five times wider than the supervised ones, because their
            many errors make the score depend more on which sessions happen to be sampled.
          </p>
        </section>

        <section className="cs-section">
          <h2>6. Where each model fails</h2>
          <p>
            Scores say which model is better; they do not say why. I saved every model&rsquo;s score for every
            test session, joined the mistakes back to their event sequences, and grouped them by length,
            exception events and anomaly type.
          </p>
          <Figure
            src="/images/projects/hdfs-errors-by-length.webp"
            alt="Bar charts by session length: Isolation Forest misses 81% of anomalies with 16 to 20 events, the LSTM misses 46% of the shortest and 58% of the longest; both flag more normal sessions as length grows"
            caption="Anomalies missed (top) and normal sessions flagged (bottom) by session length, for the two unsupervised models."
            width={1020}
            height={1260}
          />
          <p>
            <strong>Isolation Forest</strong> misses anomalies with normal-looking counts. Most of its misses are
            healthy lifecycles with a single extra &ldquo;BlockInfo not found&rdquo; error event; in a count
            vector that changes one entry from 0 to 1, which is not enough to stand out. It catches only 24% of
            that anomaly type.
          </p>
          <p>
            <strong>The LSTM</strong> catches that same type 97% of the time, because one unexpected event in an
            otherwise normal sequence is exactly what it looks for. Its own misses are the reverse: two short
            patterns, <code>[E5, E22]</code> and <code>[E5, E5, E22, E7]</code>, account for 573 of its 810
            misses. They appear over 800 times each in the unlabelled training data, always as anomalies, so a
            model that never sees labels learns them as normal, end-of-session token included. Its false alarms
            are long normal sessions whose copies arrive interleaved in an unusual order, since one improbable
            event is enough to flag a session.
          </p>
          <p>
            The result I find most interesting: of Isolation Forest&rsquo;s 795 misses and the LSTM&rsquo;s 810,
            only <strong>one</strong> is shared. Flagging a session when either model fires catches 3,367 of the
            3,368 anomalies, but keeps both models&rsquo; false alarms, so its F1 (0.722) is still below Isolation
            Forest alone.
          </p>
        </section>

        <section className="cs-section">
          <h2>7. Limits and what I would do next</h2>
          <p>
            HDFS has no timestamps, so we split sessions at random, and its heavy repetition flatters every
            model; these are comparisons between four models on shared splits, not scores to expect on new logs.
            The errors point to concrete fixes: train the LSTM only on sessions labelled normal, as the original
            DeepLog does (which needs a small labelled sample); score a session by how many improbable events it
            has rather than the single worst one, to cut false alarms on long sessions; give Isolation Forest a
            feature for rare events; and since the two unsupervised models fail on almost disjoint anomalies,
            combine their score ranks with a weighting tuned on validation.
          </p>
        </section>

        <div className="cs-actions cs-actions-end">
          <a href="/#projects" className="project-link-btn project-link-github">&larr; Back to all projects</a>
          <a
            href="https://github.com/Aditya-Tripuraneni/ml-log-anomaly-hdfs"
            className="project-link-btn project-link-demo"
            target="_blank"
            rel="noopener noreferrer"
          >
            Code on GitHub
          </a>
        </div>
      </main>
      <Footer />
    </>
  )
}
