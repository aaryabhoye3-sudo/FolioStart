import { usePortfolio } from '@/context/PortfolioContext';
import { Field, TextArea, Tip } from './fields';

export default function EditAbout() {
  const { portfolio, dispatch } = usePortfolio();

  return (
    <section id="edit-about" aria-labelledby="edit-about-h" className="scroll-mt-24">
      <h2 id="edit-about-h" className="font-display text-xl font-semibold text-slate-900">
        About
      </h2>
      <p className="mt-1 text-sm text-slate-500">Two or three short paragraphs is perfect.</p>

      <div className="mt-4">
        <Field label="Your story">
          {(id) => (
            <>
              <TextArea
                id={id}
                rows={6}
                value={portfolio.about}
                onChange={(e) => dispatch({ type: 'UPDATE_ABOUT', value: e.target.value })}
                placeholder="I'm a self-taught designer who loves making things that help people..."
              />
              <Tip>
                Start with what you <em>do</em>, not who you are. &ldquo;I make videos that help small
                businesses look great on TikTok&rdquo; is stronger than &ldquo;I'm a 16-year-old student&rdquo;.
                Then say what you're looking for.
              </Tip>
            </>
          )}
        </Field>
      </div>
    </section>
  );
}
