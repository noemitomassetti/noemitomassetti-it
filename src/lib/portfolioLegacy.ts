import { getDeepPortfolioItem } from "./portfolioDeepCatalog";
/** Legacy dossier paths remain valid, but visitors are directed to the nearest complete work. */
export function getLegacyWorkNum(slug:string):string|undefined{
 const entry=getDeepPortfolioItem(slug);
 if(!entry)return;
 if(/clinical|medical|scientific|pharmac/.test(slug))return "03";
 if(/financial|economic|commercial-report/.test(slug))return "02";
 if(/nda|confidential|legal/.test(slug))return "05";
 if(/product|handmade|catalogue-product/.test(slug))return "17";
 if(/customer|client|email-pack|aftercare/.test(slug))return entry.kind==="translation"?"18":/research/.test(slug)?"07":/editing/.test(slug)?"10":"11";
 if(/archive|drive|version-control/.test(slug))return "14";
 if(/calendar|inbox|agenda/.test(slug))return "12";
 if(/order|price-list|listino/.test(slug))return "13";
 if(/catalogue|proofread/.test(slug))return "19";
 if(/course|training/.test(slug))return "15";
 if(/microcopy|help-page/.test(slug))return "06";
 if(/web|landing|faq/.test(slug))return "21";
 if(/research|supplier|benchmark/.test(slug))return "07";
 if(/quote|proposal/.test(slug))return "20";
 if(/onboarding|audio|handover|software|manual/.test(slug))return "04";
 if(entry.kind==="translation")return "01";
 return ({backoffice:"09",research:"07",writing:"10",web:"21",customer:"11"} as Record<string,string>)[entry.item.category]||"09";
}
