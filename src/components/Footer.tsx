import FarmerMascot from './FarmerMascot'

function Footer() {
  return (
    <footer id="submit" className="py-24 bg-[var(--forest-green)] text-[var(--ivory)]">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[var(--ivory)]">
            Ready to Plant Your Idea?
          </h2>
          <p className="text-[var(--olive-light)] text-lg">
            Submission form coming soon. Check back shortly!
          </p>

          <div className="mt-8 p-8 bg-[var(--moss)]/40 rounded-2xl border border-[var(--sage)]/30">
            <div className="flex justify-center mb-4">
              <FarmerMascot size={80} />
            </div>
            <p className="text-[var(--olive-light)]">
              We're putting the finishing touches on our submission system.
              <br />
              In the meantime, your great idea is safe with you.
            </p>
          </div>
        </div>

        <div className="border-t border-[var(--sage)]/30 pt-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <FarmerMascot size={24} />
            <span className="text-[var(--olive-light)] text-sm font-medium">Ideas Farmer</span>
          </div>
          <p className="text-[var(--sage)] text-sm">
            © 2026 Ideas Farmer. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
