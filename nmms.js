
(function () {
    "use strict";

    const clean = s => String(s ?? "").replace(/\s+/g, " ").trim();
    const num = s => Number(clean(s).replace(/,/g, "")) || 0;
    const esc = s => String(s ?? "").replace(/[&<>"']/g, x => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[x]));

    const isTotalRow = s => /^total$/i.test(clean(s));

    const clusters = [
        ["BESTAVARIPETA", ["ARDHAVEEDU","BESTAVARIPETA","CUMBUM","GIDDALURU","KOMAROLU","RACHERLA"]],
        ["KANIGIRI", ["CHADRASEKARAPURAM","HANUMANTHUNIPADU","KANIGIRI","PAMUR","PEDACHERLOPALLE","VELIGANDLA"]],
        ["MARKAPURAM", ["KONAKANAMITLA","MARKAPUR","PODILI","TARLAPADU"]],
        ["YERRAGONDAPALEM", ["DORNALA","PEDAARAVEEDU","PULLALACHERUVU","TRIPURANTHAKAM","YERRAGONDAPALEM"]]
    ];

    const masterGPs = {
        "ARDHAVEEDU":["ARDHAVEEDU","AYYAVARI PALLI","BOGOLU","BOLLU PALLI","DONAKONDA","GANNEPALLI","KAKARLA","MAGUTUR","MOHIDDIN PURAM","NAGULAVARAM","PAPINENI PALLI","PEDDA KANDUKUR","RANGAPURAM","VELAGALAPAYA","YACHAVARAM"],
        "BESTAVARIPETA":["AKKAPALLI","BASINE PALLI","BESTHAVARIPET","CHETTICHERLA","CHINA OBINENIPALLE","GALIJERUGULLA","J.C.AGRAHARAM","JAGGAMBOTLAKRISHNAPURAM","KHAJIPURAM","KONA PALLI","MADHANA PULLALA CHERUVU","MOKSHA GUNDAM","NEKUNAMBAD","PACHALA VENKATA PURAM","PANDILLAPALLI","PEDA OBINENIPALLE","PITIKAYAGULLA","PUSALAPADU","SALAKALAVEEDU"],
        "CHADRASEKARAPURAM":["A.KOTHA PALLI","AMBAVARAM","ANIKALA PALLI","ARIVEMULA","AYYALURIVARI PALLI","BOYAMADUGULA","CHANDRA SEKHARA PURAM","CHENNAPANAYUNI PALLE","CHERLOPALLI","CHINTHAPUDI","DARSIGUNTA PETA","K.AGRAHARAM","KAMBHAM PADU","KOVILAM PADU","NALLAMADUGULA","PEDA GOGULAPALLI","PEDARAJU PALEM","PULLAGURA PALLI","REDDYGARI KOTHAPALLI","REGULA CHILAKA","UPPALAPADU","VATLA BAYALU","VENGANAGUNTA"],
        "CUMBUM":["AURANGABAD","CHINA CUMBUM","CUMBUM","DARGA","HAZARAT GUDEM","JANGAMGUNTLA","KANDULA PURAM","LAKSHMI KOTA","LINGAPURAM","NARISIREDDY PALLI","PEDANALLA KALVA","RAVIPADU","THURIMELLA","YERRABALEM"],
        "DORNALA":["BODENAIK THANDA","CHINA DORNALA","CHINAGUDIPADU","CHINTHALA","GANTAVARI PALLI","JAMMIDORNALA","KATA KANI PALLI","KORRA PROLU","NALLAGUNTLA","PEDA BOMMALA PURAM","PEDA DORNALA","PEDDA DORNALA","RAMACHANDRA KOTA","YADAVALLI","YEGUVA CHERLO PALLI"],
        "GIDDALURU":["ADIMURTHY PALLI","AMBAVARAM","DIGUVA METTA THANDA","GADIKOTA","JAYARAMAPURAM","KANCHI PALLI","KOMMUNURU","KONGALA VEEDU","KOTHAKOTA","KRISHNAM SETTY PALLI","MUNDLA PADU","NARAVA","OBULAPURAM","PODILI KONDA PALLE","SANJEEVARAO PETA","THAMBALLA PALLI","THIMMA PURAM","VELLUPALLI","VUYYALA WADA"],
        "HANUMANTHUNIPADU":["DASALLA PALLI","DASARIPALLI","DODDI CHINTALA","GAYAMVARIPALLI","GOLLA PALLI","HANUMANTHA PURAM","HANUMANTHUNI PADU","HAZEEPURAM","KISTAMPALLI","KONDAREDDI PALLI","KUTAGUNDLA","LINGAMGUNTLA","MITTAPALEM","MOHAMMADA PURAM","MUPPALLA PADU","NALLAGANDLA","NANDANAVANAM","SEETHARAMA PURAM","THIMMAREDDI PALLI","UMMANA PALLI","VALICHERLA","VEERARAMA PURAM","VEMULA PADU"],
        "KANIGIRI":["BADUGULERU","BALLI PALLI","BOMMIREDDY PALLI","CHAKIRALA","CHALLAGIRI GILA","CHEERLADINNE","CHINAIRLA PADU","DIRISAVANCHA","GANUGA PENTA","GOSULAVEEDU","GUDI PADU","GURAVAJI PETA","JAMMALAMADAKA","KRISHNA PURAM","LINGAREDDY PALLI","N.GOLLAPALLI","PERAMGUDI PALLE","POLAVARAM","PONUGODU","TAKKELLA PADU","THALLUR","THUMMAGUNTA","VANGA PADU","YADAVALLI","YERUVARIPALLI"],
        "KOMAROLU":["ALLINAGARAM","BADINENI PALLI","BRAHMANA PALLE","CHINTHALA PALLI","DADDAWADA","EDAMAKALLU","KOMAROLU","MUKTHAPURAM","NALLAGUNTLA","PULLAREDDI PALLI","RAJUPALEM","REDDICHERLA","SURAVARI PALLI","TATICHERLA"],
        "KONAKANAMITLA":["BATCHALAKURAPADU","CHINAMANAGUNDAM","CHINARIKATLA","CHINTA GUNTA","GANIVANI PADU","GARIMANA PENTA","GARLADINNE","GOTLAGATTU","IRASALAGUNDAM","KATRAGUNTA","KONAKANAMITLA","MANGAPURAM","MUNAGAPADU","NAGAMPALLI","NAGARAJU GUNTA","NAGIREDDYPALLI","PEDARIKATLA","REGUMANUPALLI","SALANUTHALA","SIDDAVARAM","THUVVA PADU","VADDIMADUGU","VAGEMADUGU","VELIGANDLA","VINJAVARTHI PADU","YEDURALLA PADU"],
        "MARKAPUR":["1BONDALA PADU","BHUPATHI PALLI","BODAPADU","CHINTAKUNTA","DARIMADUGU","GAJJALA KONDA","GOGULADINNE","GOTTIPADIA","IDUPUR","JAMMANA PALLI","K.KOTHAPALLI","KOLABHIMUNIPADU","KONDE PALLI","MALYAVANTHUNI PADU","NAIDUPALLI","NIKARAMPALLI","PEDA NAGULAVARAM","PEDA YACHAVARAM","RAMACHENDRAPURAM","RAYAVARAM","THIPPAYA PALEM","VEMULAKOTA"],
        "PAMUR":["AYYANNA KOTA","AYYAVARI PALLI","BALIJAPALEM","BODAWADA","BOTLA GUDUR","BUKKAPURAM","CHILAMKUR","CHINTHALA PALEM","DADIREDDI PALLI","DUBHAGUNTA","EAST KODIGUDLA PADU","INIMERLA","KAMBHALADINNE","KATTAKINDA PALLI","KODIGUMPALA","LAKSHMI NARASAPURAM","MARKONDAPURAM","MOPADU","NARRAMARELLA","NUTCHUPODA","PAMUR","RAVIGUNTA PALLI","VAGGAM PALLI","VEERABHADRA PURAM","WEST KTTAKINDI PALLE"],
        "PEDAARAVEEDU":["BADVEEDU","BADVEEDU CHERLOPALLI","BOYADA GUMPULA","CHATLA MITTA","CUMBUMPADU","DEVARAJU GATTU","GOBBURU","GUNDAMCHARLA","KALANUTHALA","MADDALAKATLA","PEDA ARAVEEDU","PUCHAKAYALAPALLI","RAMAYAPALEM","REGUMANIPALLI","S.KOTHA PALLI","SANIKAVARAM","SUNKESULA","THANGIRALLAPALLI","THOKA PALLI"],
        "PEDACHERLOPALLE":["BATTUPALLI","CHINAVARI MADUGU","CHINTHAGUM PALLI","CHOWTA GOGULA PALLE","GUDEVARI PALEM","GUNTU PALLI","LAKSHMAKKA PALLI","MARELLA","MUDDAPADU","MURUGUMMI","NEREDU PALLI","PEDA ALAVALA PADU","PEDA IRLA PADU","PEDACHERLO PALLI","POTHAVARAM","TALAKONDAPADU","VAPAGUM PALLI","VENGALAYAPALLI"],
        "PODILI":["AKKA CHERUVU","AMUDALAPALLI","ANNA VARAM","EGALAPADU","KONDAYA PALEM","KUNCHEPALLI","MALLAVARAM","MUGACHINTHALA","OBULAKKA PALLI","PAMULAPADU","SUDANAGUNTA","THALAMALLA","THUMMAGUNTA","UPPALAPADU","YELURU","ZUVVALERU"],
        "PULLALACHERUVU":["CHAPALA MADUGU","GANGAVARAM","GARAPENTA","ISUKATRIPURAVARAM","KAVALA KUNTLA","KOMAROLU","MALLAPALEM","MANE PALLI","MARRIVEMULA","MUTUKULA","NARA JAMULA THANDA","NAYUDUPALEM","PEDDA PRC","PIDIKITIVARI PALLI","PULLALA CHERUVU","RACHA KONDA","SATHA KODU","SUDHAKURAVA THANDA","YENDRA PALLI"],
        "RACHERLA":["AKAVEEDU","ANUMALA PALLI","CHINAGANI PALLI","CHOLLAVEEDU","EDAVALLI","GOWTHAVARAM","GUDIMETLA","JALLYVANIPULLALACHERUVU","KALVAPALLI","ODDULAVAGU PALLI","PALAKAVEEDU","RACHERLA","SATYAVOLU","SOMIDEVI PALLI"],
        "TARLAPADU":["CHENNA REDDI PALLI","GANUGAPENTA","GOLLA PALLI","JAGANNADHA PURAM","KALUZUVVALAPADU","KETHAGUDIPI","MANGALA KUNTA","MEERJA PETA","NAGENDLA MUDUPU","POTHALAPADU","RAGASAMUDRAM","SEETHANAGULAVARAM","SUREPALLI","TADIVARI PALLI","TARLUPADU","THUMMALACHERUVUU"],
        "TRIPURANTHAKAM":["D.V.N.COLONY","DUPADU","ENDURIVARI PALEM","G.UMMADIVARAM","GANAPAVARAM","GOLLA PALLI","K.ANNASAMUDRAM","KANKANALA PALLI","KESINENIPALLI","LELLAPALLI","MEDAPI","MIRIAM PALLI","MITTAPALEM","MUDIVEMULA","NADIGADDA","ODDUPALEM","PATHA ANNASAMUDRAM","RAJU PALEM","RAMASAMUDRAM","SANGAM THANDA","SOMEPALLI","TRIPURANTHAKAM","VELLAMPALLI","VISWANADHAPURAM"],
        "VELIGANDLA":["BALLAVARAM","CHODAVARAM","GANNAVARAM","GOKULAM","GUDIPATIPALLI","HUSSAINPURAM","IMMADI CHERUVU","JALLAPALEM","KANKANAM PADU","KOTALAPALLI","MARAPAGUNTLA","MOGALLUR","MOTUPALLI","NAGIREDDY PALLI","PANDUVA","PANDUVA NAGULA VARAM","PULIKUNTLA RALLA PALLI","RAMAGOPALAPURAM","RAMALINGA PURAM","VEDULLA CHERUVU","VELIGANDLA"],
        "YERRAGONDAPALEM":["AMMANIGUDIPADU","BOYALA PALLI","GANGAPALEM","GANJIVARI PALLI","GOLLAVIDIPI","GURRAPUSALA","KAASIKUNTA THANDA","KOLUKULA","MELLAMPALLI","MOGULLAPALLI","NARASAYA PALEM","PAALUTLA THANDA","TAMADAPALLI","VADAMPALLI","VEERABHADRA PURAM","VENKATADRI PALEM","YERRAGONDAPALEM"]
    };

    // Preserve GP from the original master list.
    masterGPs.YERRAGONDAPALEM.splice(5, 0, "GURIJE PALLI");

    const normalize = s => clean(s).toUpperCase();

    function findTable(doc, namePattern) {
        const candidates = [...doc.querySelectorAll("table")]
            .map(table => ({
                table,
                header: [...table.rows].find(row =>
                    namePattern.test(clean(row.textContent)) &&
                    /persondays/i.test(clean(row.textContent))
                )
            }))
            .filter(x => x.header)
            .sort((a, b) => a.table.rows.length - b.table.rows.length);

        return candidates[0];
    }

    function getColumns(header, namePattern) {
        const cells = [...header.cells].map(c =>
            clean(c.textContent).toLowerCase()
        );

        return {
            name: cells.findIndex(c => namePattern.test(c)),
            persondays: cells.findIndex(c => /persondays/.test(c))
        };
    }

    function findPanchayatRows(doc) {
        const candidate = findTable(doc, /panchayats/i);

        if (!candidate) {
            throw new Error("Panchayat table not found");
        }

        const cols = getColumns(candidate.header, /panchayat/i);

        if (cols.name < 0 || cols.persondays < 0) {
            throw new Error("Panchayat columns not found");
        }

        return [...candidate.table.rows]
            .filter(r =>
                r !== candidate.header &&
                r.cells.length > Math.max(cols.name, cols.persondays)
            )
            .map(r => ({
                n: clean(r.cells[cols.name].textContent),
                p: num(r.cells[cols.persondays].textContent)
            }))
            .filter(x =>
                x.n &&
                /[a-z]/i.test(x.n) &&
                !isTotalRow(x.n)
            );
    }

    const blocks = findTable(document, /blocks/i);

    if (!blocks) {
        alert("Open the NMMS Markapuram Blocks report first.");
        return;
    }

    const cols = getColumns(blocks.header, /block/i);

    if (cols.name < 0 || cols.persondays < 0) {
        alert("Block report columns not found.");
        return;
    }

    const blockRows = [...blocks.table.rows]
        .filter(r =>
            r !== blocks.header &&
            r.cells.length > Math.max(cols.name, cols.persondays)
        )
        .map(r => ({
            b: normalize(r.cells[cols.name].textContent),
            u: r.cells[cols.name].querySelector("a")?.href,
            total: num(r.cells[cols.persondays].textContent)
        }))
        .filter(x => x.b && x.u && !isTotalRow(x.b));

    if (!blockRows.length) {
        alert("No block links found.");
        return;
    }

    const reportDate =
        document.querySelector('input[type="date"]')?.value ||
        (document.body.innerText.match(/\b\d{1,2}[/-]\d{1,2}[/-]\d{4}\b/) || [""])[0];

    // Reuse the tab opened by the mobile bookmarklet.
    let reportWindow = window.nmmsReportWindow;

    if (!reportWindow || reportWindow.closed) {
        reportWindow = window.open("", "_blank");
    }

    // Fall back to an overlay if mobile Chrome blocks pop-ups.
    let overlay = null;
    let reportDoc;

    if (reportWindow) {
        reportDoc = reportWindow.document;
        reportDoc.open();
        reportDoc.write(
            '<!doctype html><html><head>' +
            '<meta name="viewport" content="width=device-width, initial-scale=1">' +
            '<title>NMMS Report</title></head><body></body></html>'
        );
        reportDoc.close();
    } else {
        reportWindow = window;
        reportDoc = document;
        overlay = document.createElement("div");
        overlay.style.cssText =
            "position:fixed;inset:0;background:white;color:black;" +
            "z-index:2147483647;overflow:auto;padding:10px;";
        document.body.appendChild(overlay);
    }

    const root = overlay || reportDoc.body;

    root.innerHTML = `
        <div style="font-family:Arial;text-align:center;padding:30px">
            <h2>DWMA MARKAPURAM</h2>
            <p id="nmmsProgress">Preparing attendance report...</p>
            <progress id="nmmsProgressBar" value="0" max="${blockRows.length}"
                style="width:90%;height:20px"></progress>
            <p>Please wait. Do not close this page.</p>
        </div>
    `;

    let nextIndex = 0;
    let completed = 0;
    const failed = [];

    async function fetchBlock(row) {
        let lastError;

        for (let attempt = 0; attempt < 3; attempt++) {
            const controller = new AbortController();
            const timer = setTimeout(() => controller.abort(), 30000);

            try {
                const response = await fetch(row.u, {
                    credentials: "include",
                    signal: controller.signal
                });

                if (!response.ok) {
                    throw new Error("HTTP " + response.status);
                }

                const html = await response.text();

                const parsed = new DOMParser()
                    .parseFromString(html, "text/html");

                const panchayats = findPanchayatRows(parsed);

                const total = panchayats.reduce((sum, p) => sum + p.p, 0);

                if (total !== row.total) {
                    throw new Error(
                        "Attendance total mismatch: " +
                        total + " / " + row.total
                    );
                }

                return panchayats;

            } catch (error) {
                lastError = error;

                if (attempt < 2) {
                    await new Promise(resolve =>
                        setTimeout(resolve, 1000)
                    );
                }
            } finally {
                clearTimeout(timer);
            }
        }

        throw lastError;
    }

    async function worker() {
        while (nextIndex < blockRows.length) {
            const row = blockRows[nextIndex++];

            try {
                row.panchayats = await fetchBlock(row);
            } catch (error) {
                failed.push(row.b + ": " + error.message);
            }

            completed++;

            reportDoc.getElementById("nmmsProgress").textContent =
                "Reading blocks: " + completed + " / " + blockRows.length;

            reportDoc.getElementById("nmmsProgressBar").value = completed;
        }
    }

    function generateReport() {
        const byBlockName = Object.fromEntries(
            blockRows.map(row => [row.b, row])
        );

        const missing = clusters
            .flatMap(cluster => cluster[1])
            .filter(name => !byBlockName[name]);

        if (missing.length) {
            failed.push("Missing blocks: " + missing.join(", "));
        }

        if (failed.length) {
            throw new Error(failed.join("\n"));
        }

        let sl = 0;
        let districtTotal = 0;
        const bodyRows = [];
        const excelRows = [];

        function addRow(block, gp, value, cluster) {
            sl++;

            bodyRows.push(
                `<tr class="${value === 0 ? "notReported" : ""}">
                    <td>${sl}</td>
                    <td>${esc(block)}</td>
                    <td>${esc(gp)}</td>
                    <td>${value}</td>
                </tr>`
            );

            excelRows.push({
                "Sl.No": sl,
                "Block": block,
                "GP": gp,
                "No of Labour Reported": value,
                "Cluster": cluster
            });
        }

        function addTotal(name, total, cluster, cssClass) {
            bodyRows.push(
                `<tr class="${cssClass}">
                    <td></td>
                    <td colspan="2">${esc(name)}</td>
                    <td>${total}</td>
                </tr>`
            );

            excelRows.push({
                "Sl.No": "",
                "Block": name,
                "GP": "",
                "No of Labour Reported": total,
                "Cluster": cluster
            });
        }

        clusters.forEach(([clusterName, blockNames]) => {
            let clusterTotal = 0;

            blockNames.forEach(blockName => {
                const reported = byBlockName[blockName].panchayats;
                const reportedMap = new Map();

                reported.forEach(p => {
                    const key = normalize(p.n);
                    reportedMap.set(
                        key,
                        (reportedMap.get(key) || 0) + p.p
                    );
                });

                const usedKeys = new Set();
                let blockTotal = 0;

                (masterGPs[blockName] || []).forEach(gpName => {
                    const key = normalize(gpName);
                    usedKeys.add(key);

                    const value = reportedMap.get(key) || 0;

                    blockTotal += value;
                    addRow(blockName, gpName, value, clusterName);
                });

                reportedMap.forEach((value, key) => {
                    if (usedKeys.has(key)) return;

                    blockTotal += value;

                    addRow(
                        blockName,
                        key + " (not in GP list)",
                        value,
                        clusterName
                    );
                });

                clusterTotal += blockTotal;

                addTotal(
                    blockName + " Block Total",
                    blockTotal,
                    clusterName,
                    "blockTotal"
                );
            });

            districtTotal += clusterTotal;

            addTotal(
                clusterName + " Cluster Total",
                clusterTotal,
                clusterName,
                "clusterTotal"
            );
        });

        addTotal(
            "Markapur District Total",
            districtTotal,
            "",
            "districtTotal"
        );

        root.innerHTML = `
            <style>
                @page { size: A4 portrait; margin: 8mm; }

                #nmmsReport {
                    font-family: Arial, sans-serif;
                    font-size: 12px;
                    color: black;
                    background: white;
                }

                #nmmsReport * {
                    box-sizing: border-box;
                }

                #nmmsReport .bar {
                    text-align: center;
                    padding: 10px 4px;
                }

                #nmmsReport button {
                    background: #1769aa;
                    color: white;
                    border: 0;
                    padding: 10px 14px;
                    margin: 4px;
                    border-radius: 5px;
                    font-size: 14px;
                    cursor: pointer;
                }

                #nmmsReport button:disabled {
                    opacity: 0.5;
                }

                #nmmsReport .title {
                    text-align: center;
                    font-size: 18px;
                    font-weight: bold;
                    margin: 5px;
                }

                #nmmsReport .subtitle {
                    text-align: center;
                    font-size: 13px;
                    font-weight: bold;
                    margin: 5px 0 10px;
                }

                #nmmsReport table {
                    border-collapse: collapse;
                    width: 100%;
                }

                #nmmsReport th,
                #nmmsReport td {
                    border: 1px solid #222;
                    padding: 5px;
                    overflow-wrap: anywhere;
                }

                #nmmsReport th {
                    background: black;
                    color: white;
                    text-align: center;
                }

                #nmmsReport td:first-child,
                #nmmsReport td:last-child {
                    text-align: center;
                }

                #nmmsReport .notReported td {
                    background: #f4cccc;
                    color: #8b0000;
                    font-weight: bold;
                }

                #nmmsReport .blockTotal td {
                    background: #dbe9f7;
                    font-weight: bold;
                }

                #nmmsReport .clusterTotal td {
                    background: #92d050;
                    font-weight: bold;
                }

                #nmmsReport .districtTotal td {
                    background: #ffff00;
                    font-weight: bold;
                }

                @media print {
                    #nmmsReport .bar {
                        display: none;
                    }

                    #nmmsReport {
                        print-color-adjust: exact;
                        -webkit-print-color-adjust: exact;
                    }

                    #nmmsReport tr {
                        break-inside: avoid;
                    }
                }
            </style>

            <div id="nmmsReport">
                <div class="bar">
                    <button id="nmmsPrint">Print / PDF</button>
                    <button id="nmmsDownload" disabled>
                        Download Excel
                    </button>
                    ${overlay ? '<button id="nmmsClose">Close</button>' : ""}
                    <div id="nmmsStatus">Loading Excel export...</div>
                </div>

                <div class="title">DWMA :: MARKAPURAM</div>

                <div class="subtitle">
                    NMMS GP WISE LABOUR REPORT AS ON DATE
                    ${reportDate ? " - " + esc(reportDate) : ""}
                </div>

                <table>
                    <thead>
                        <tr>
                            <th>Sl.No.</th>
                            <th>Name of the Block</th>
                            <th>Name of the GP</th>
                            <th>No of Labour Reported</th>
                        </tr>
                    </thead>
                    <tbody>${bodyRows.join("")}</tbody>
                </table>
            </div>
        `;

        reportDoc.getElementById("nmmsPrint").onclick = () => {
            reportWindow.print();
        };

        if (overlay) {
            reportDoc.getElementById("nmmsClose").onclick = () => {
                overlay.remove();
            };
        }

        const downloadBtn = reportDoc.getElementById("nmmsDownload");
        const status = reportDoc.getElementById("nmmsStatus");

        function enableExcel() {
            downloadBtn.disabled = false;
            status.textContent = "Report ready. Tap Download Excel.";

            downloadBtn.onclick = () => {
                try {
                    const XLSX = reportWindow.XLSX;

                    const workbook = XLSX.utils.book_new();

                    const sheet = XLSX.utils.json_to_sheet(excelRows);

                    sheet["!cols"] = [
                        { wch: 8 },
                        { wch: 35 },
                        { wch: 40 },
                        { wch: 24 },
                        { wch: 25 }
                    ];

                    XLSX.utils.book_append_sheet(
                        workbook,
                        sheet,
                        "GP Wise Labour"
                    );

                    const filenameDate = reportDate.replace(/[/\\]/g, "-");

                    XLSX.writeFile(
                        workbook,
                        "NMMS_GP_Wise_Labour_Report" +
                        (filenameDate ? "_" + filenameDate : "") +
                        ".xlsx"
                    );

                } catch (error) {
                    alert("Excel export failed: " + error.message);
                }
            };
        }

        if (reportWindow.XLSX) {
            enableExcel();
        } else {
            const script = reportDoc.createElement("script");

            script.src =
                "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js";

            script.onload = enableExcel;

            script.onerror = () => {
                status.textContent =
                    "Excel library failed to load. Check internet connection.";
            };

            reportDoc.head.appendChild(script);
        }
    }

    Promise.all(
        Array.from({ length: 3 }, () => worker())
    )
    .then(generateReport)
    .catch(error => {
        root.innerHTML = `
            <div style="font-family:Arial;padding:20px;color:#a00000">
                <h2>NMMS Report Error</h2>
                <p>Report generation stopped to prevent incorrect attendance data.</p>
                <pre style="white-space:pre-wrap">${esc(error.message)}</pre>
                <p>Return to the NMMS Blocks page and try again.</p>
            </div>
        `;

        if (overlay) {
            const close = reportDoc.createElement("button");
            close.textContent = "Close";
            close.onclick = () => overlay.remove();
            root.appendChild(close);
        }
    });

})();
