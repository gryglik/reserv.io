import i18n from "i18next"
import { SUPPORTED_LANGUAGES } from "../../util/i18n";

export default function LanguageSwitcher() {

    async function handleLanguageChange(event) {
        const selectedLanguage = event.target.value;
        await i18n.changeLanguage(selectedLanguage); // returns a promise - @TODO can it be 
    }

    const currentLanguage = i18n.languages;
    const supportedLanguages = SUPPORTED_LANGUAGES //i18n.languages;

    console.log(supportedLanguages)

    return (
        <select
            onChange={handleLanguageChange}
            value={currentLanguage}
        >
            {supportedLanguages.map((language) => (
                <option key={language} value={language}>
                    {language}
                </option>
            ))}
        </select>
    );

}