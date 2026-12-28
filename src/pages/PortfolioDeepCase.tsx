import { Navigate, useLocation, useParams } from "react-router-dom";
import { getLanguageFromPath, getLocalizedPath } from "@/lib/i18n/routes";
import { getPortfolioDocumentPath } from "@/lib/portfolioDocumentPaths";
import { getLegacyWorkNum } from "@/lib/portfolioLegacy";
export default function PortfolioDeepCase(){
 const lang=getLanguageFromPath(useLocation().pathname);
 const {slug}=useParams<{slug:string}>();
 const num=getLegacyWorkNum(slug||"");
 return <Navigate replace to={num?getPortfolioDocumentPath(num,lang):getLocalizedPath("portfolio",lang)}/>;
}
