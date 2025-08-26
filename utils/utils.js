export function getAsList(elem_list) {
    // '''returns a list of strings'''

    return Array.from(elem_list).map(m => cleanStrings(m.textContent))
}

export function cleanStrings(string) {
    // '''returns string normalising whitespace and joining'''

    return string.replace(/\s+/g, ' ').trim();
}

export function parseInfoTable(info_table_elem) {

    // Method 1: Get labels and data simultaneously
    const row_labels = getAsList(info_table_elem.querySelectorAll(".txt-label"))
    const row_body = getAsList(info_table_elem.querySelectorAll(".txt-body"))
    const table_data = Object.fromEntries(
        row_labels.map((label, i) => [label, row_body[i].trim()])
    )

    table_data['Coram'] = table_data.Coram.split(';').map(x => x.trim())
    table_data["Counsel"] = cleanStrings(table_data['Counsel Name(s)']).split(';').map(x => x.trim())
    table_data["Parties"] = table_data['Parties'].split("—").map(x => x.trim())

    delete table_data['Counsel Name(s)']
    
    // const table_rows = info_table_elem.querySelectorAll(".info-row")


    return table_data
}