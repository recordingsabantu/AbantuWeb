# Language support roadmap

The public website interface is currently published in English. The language selector identifies planned languages but does not claim that translations are available. Do not mark a locale as live until its complete interface and key business, privacy, legal and financial copy have been translated and reviewed by qualified human speakers.

## South African language rollout

English is current. Next candidates for a reviewed release: isiZulu, isiXhosa, Afrikaans, isiNdebele, siSwati, Sesotho, Sepedi, Setswana, Tshivenda and Xitsonga. South African Sign Language should be supported through appropriately produced signed media and accessibility review rather than presented as ordinary translated text.

## International roadmap

Portuguese, French, Spanish, Swahili, Arabic, German and Chinese are planned only. Arabic layouts require right-to-left testing. Use locale-specific number, date, currency and consent copy.

## Translation workflow

1. Keep source interface strings in `en.json` with stable keys.
2. Add one locale file per language and keep keys in sync.
3. Obtain human translation and review, including a second review for financial, legal and privacy copy.
4. Test language switching, keyboard access, screen readers, line expansion, mobile layouts and right-to-left direction where relevant.
5. Update the navigation selector only after the locale is actually published.

No translation in this repository should be represented as professionally reviewed without a recorded reviewer and approval.
