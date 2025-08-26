import {cleanStrings, getAsList} from "../utils/utils.js"

export function lawnetcomExtractor(document) {
    const data = {}
    data.Title = cleanStrings(document.querySelector("h2.title").textContent)
    data.Citations = getAsList(document.querySelectorAll("div.lr_citation_link"))
    
    data.Tags = Array.from(document.querySelector("section#legal-topics").querySelectorAll("div.lr_cw_grp")).map(
        elem => getAsList(elem.querySelectorAll("div.lr_cw"))
    )
    
    data['Case Number'] = cleanStrings(document.querySelector("div.case_number").textContent)
    data['Decision Date'] = cleanStrings(document.querySelector("div.decision_date").textContent)
    data['Tribunal/Court'] = cleanStrings(document.querySelector("div.tribunal_court").textContent)
    
    data.Coram = getAsList(document.querySelector("div.coram").querySelectorAll('span.bullet-separator'))
    data.Parties = getAsList(document.querySelector("div.parties").querySelectorAll('span.bullet-separator'))
    data.Counsel = getAsList(document.querySelector("div.counsel_name").querySelectorAll('span.bullet-separator'))



    return data

}