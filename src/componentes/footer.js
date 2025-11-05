import React from "react";
import * as footerStyles from "./footer.module.css";

export default function Footer({copyrightYear}) {
    return (
        <footer className={footerStyles.footer}>
            <p>© {copyrightYear} Estudos de Gatsby. Todos os direitos reservados.</p>
        </footer>
    );
}
