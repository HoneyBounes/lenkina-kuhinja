# Lenkina Kuhinja

# PROJECT: A Personalized Cooking Game

Build a fully playable, mobile-first cooking game inspired by the gameplay and visual experience of Cookingo: Perfect Meal by DIGO Lab.

Use the attached reference screenshots to understand the visual direction, interactions, animations and overall cooking experience. Create an original game inspired by these mechanics, without copying proprietary assets or branding.

This is a personalized romantic gift, so the game should feel cute, cozy, polished and personal.

Important gameplay adjustments:
- Just without the time limit (relaxed, cozy, no timer countdown pressure).
- The game has concrete linear cooking: you need to do this and this and this, and then you progress in the cooking.
- Repeatable environments and tools (cutting/prep board, sink/washing, stove with frypan/induction, deep fryer, batter bowl/mixer, plating/serving).

## 1. LANGUAGE
This is extremely important:
- All user-facing text must be in Serbian.
- Use Serbian Latin alphabet.
- All menus, buttons, recipe names, instructions, messages and notifications must be in Serbian.
- The development instructions and code can remain in English.
- Do not mix English and Serbian in the user interface.

## 2. VISUAL STYLE AND GAMEPLAY
The game should follow the style of Cookingo: Perfect Meal (see attached screenshots).
The gameplay revolves around preparing individual meals through interactive cooking stages:
- Top-down isometric station views (cutting board, sink, stove, fryer, assembly).
- Segmented step progress bar at the top showing the current stage of cooking.
- Tap, drag and swipe to interact with food and tools.
- Chop vegetables and ingredients.
- Mix and whisk ingredients.
- Cook, fry, deep-fry or bake food with satisfying sizzle/audio-visual feedback.
- Assemble and plate the finished meal.
- Satisfying animations, visual feedback, and cheerful cozy atmosphere.

## 3. MAIN CHARACTERS
Two recurring characters:
- **The girlfriend (Main character / Chef)**:
  - Blue eyes.
  - Dark red hair, shoulder-length.
  - Cute, friendly facial features, warm and cheerful personality.
  - Recognizable throughout the game, wears cozy casual/chef apron.
- **The boyfriend (Customer / Taster)**:
  - Brown eyes.
  - Short haircut with a regular fade.
  - Young male appearance, friendly expression.
  - Appears during serving scenes, receiving the finished dishes and reacting happily with love/thumbs up.

## 4. SETTING
A cozy apartment kitchen. Focus remains on the food and cooking interactions with warm, welcoming colors.

## 5. MAIN MENU
- Game title: "Naša kuhinjica".
- Prominent "Igraj" button.
- "Knjiga recepata" button.
- Medal collection / progress indicator (e.g. 0/8 medalja).
- Sound mute/unmute button (Web Audio API cozy sound effects).

## 6. RECIPE BOOK AND LEVELS (All 8 available from the start)
1. Taljatele bolonjeze (sauce prep, boiling/combining pasta)
2. Tortilje sa piletinom (chicken prep, chopping veggies, assembling tortillas)
3. Burgeri (forming patties, grilling on stove, assembling buns & toppings)
4. Domaće kiflice (dough prep, rolling/shaping, baking)
5. Novogodišnji kolačići (rolling dough, cutting festive shapes, decorating)
6. Brookie (brownie & cookie batter prep, combining in tray, baking)
7. Pica margarita (stretching dough, spreading tomato sauce, mozzarella, baking)
8. Pileći box (seasoning chicken, dredging in flour/batter, deep frying, serving with fries)

Each recipe has its own interactive stages, food visuals, and final dish presentation.

## 7. MEDAL SYSTEM
- One medal per completed recipe.
- Completion animation and medal awarded.
- Progress saved in localStorage.
- Clear total progress count (e.g. 3/8 medalja).

## 8. FINAL SCREEN
When all 8 medals have been collected, unlock a special romantic ending screen with both characters together, celebrating all dishes, and showing this exact message:
"Nije važno koliko je sve savršeno ispalo. Najlepše je to što si sve ovo pravila sa ljubavlju. Hvala ti za svaki zalogaj, svaki trud i svaki trenutak. ❤️"

## 9. TECHNICAL
- React + TypeScript, mobile-first responsive design.
- LocalStorage progress.
- Web Audio sound effects with mute toggle.
- Smooth CSS/Framer Motion animations for tactile dragging, chopping, stirring, and cooking.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://lenkina-kuhinja.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/a434c85b-8a59-4107-bc92-e1719536dac0).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
