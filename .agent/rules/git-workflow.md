# Git Workflow — STRICT RULE (sabse upar ki priority)

**Agent kabhi bhi git ya GitHub ki koi write command nahi chalayega. `main` branch ko kisi bhi halat mein nahi chherna.**

## Branch
- Saara kaam **sirf `dev_wahab`** branch par hota hai. Isi branch par rehna hai.
- `main` ko chah kar bhi nahi chherna: na checkout, na edit, na merge, na commit, na push, na delete, na rebase.
- Koi aur branch bhi nahi banani aur na usme switch karna (`checkout`, `switch`, `branch`).
- Kaam shuru karne se pehle sirf check karo ke current branch `dev_wahab` hai (`git branch --show-current`). Agar `dev_wahab` nahi hai to **kuch bhi change mat karo**, user ko batao aur ruk jao.

## Agent ko ye commands KABHI nahi chalani
`git push`, `git pull`, `git fetch`, `git merge`, `git rebase`, `git cherry-pick`, `git checkout`, `git switch`, `git branch` (create/delete/rename), `git reset`, `git restore`, `git revert`, `git clean`, `git stash`, `git tag`, `git remote`, `git clone`, `git commit`, `git add`, `gh` (GitHub CLI) ki koi bhi command, aur PR/issue banana ya GitHub API call karna.
Force flags (`--force`, `--hard`, `--no-verify`) to bilkul bhi nahi.

## Agent ye kar sakta hai (sirf read-only)
`git status`, `git diff`, `git log`, `git branch --show-current`, `git show`.
Inka maqsad sirf apna kaam check karna aur user ko summary dena hai.

## Merge / pull / push
- Push ke baad **merge aur pull user khud karega**. Agent in mein kisi bhi tarah involve nahi hoga.
- Commit, push aur merge ka faisla user ka hai. Kaam ke end mein agent sirf ye batayega: kaunsi files badli (`git status` / `git diff` ke hisaab se). Commit message chahiye ho to suggest kar sakta hai, khud commit nahi karega.

## Agar kuch ghalat lage
- Agar task ke liye lagta hai ke git command ya `main` par jaana zaroori hai, to **ruk kar user se poochho**. Khud decide mat karo.
- Agar changes ghalat ho gaye hon, undo ke liye git commands mat chalao. Files ko wapas edit karke theek karo aur user ko batao.