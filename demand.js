
(function () {
    "use strict";

    const D = {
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
        "YERRAGONDAPALEM":["AMMANIGUDIPADU","BOYALA PALLI","GANGAPALEM","GANJIVARI PALLI","GOLLAVIDIPI","GURIJE PALLI","GURRAPUSALA","KAASIKUNTA THANDA","KOLUKULA","MELLAMPALLI","MOGULLAPALLI","NARASAYA PALEM","PAALUTLA THANDA","TAMADAPALLI","VADAMPALLI","VEERABHADRA PURAM","VENKATADRI PALEM","YERRAGONDAPALEM"]
    };

    const n = s => String(s ?? "")
        .replace(/\s+/g, " ").trim();

    const U = s => n(s).toUpperCase();

    const e = s => String(s ?? "").replace(/[&<>"']/g, c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[c]));

    try {

        let t = null;
        let h = null;

        // Find the R13.1 demand table.
        for (const T of document.querySelectorAll("table")) {
            for (const r of T.rows) {
                const x = [...r.cells].map(c =>
                    n(c.innerText).toLowerCase()
                );

                if (
                    x.some(v => v.includes("panchayat")) &&
                    x.some(v => v.includes("rozgar")) &&
                    x.some(v => v.includes("block"))
                ) {
                    t = T;
                    h = r;
                    break;
                }
            }

            if (t) break;
        }

        if (!t) {
            alert("Demand table not found. Open the R13.1 report first.");
            return;
        }

        const H = [...h.cells].map(c =>
            n(c.innerText).toLowerCase()
        );

        const bi = H.findIndex(v => v.includes("block"));
        const pi = H.findIndex(v => v.includes("panchayat"));
        const ci = H.findIndex(v => v.includes("rozgar"));

        if ([bi, pi, ci].some(i => i < 0)) {
            alert("Required report columns not found.");
            return;
        }

        const rows = [...t.rows].slice(
            [...t.rows].indexOf(h) + 1
        );

        let bname = "";
        let last = "";
        let processed = 0;

        const cnt = Object.create(null);

        // Count job card entries using the original logic.
        for (const r of rows) {

            const c = r.cells;

            if (c.length <= Math.max(bi, pi, ci)) continue;

            let p = n(c[pi].innerText);

            if (/^\d+$/.test(p)) continue;
            if (/^(grand\s+)?total$/i.test(p)) continue;

            const b = n(c[bi].innerText);

            if (b && !bname) bname = b;

            if (b && bname && U(b) !== U(bname)) {
                throw new Error(
                    "Multiple blocks detected. Open a single block report."
                );
            }

            const k = n(c[ci].innerText)
                .replace(/\s+/g, "");

            if (p) {
                last = p;
            } else {
                p = last;
            }

            if (!p || !k) continue;

            const pk = U(p);

            cnt[pk] = (cnt[pk] || 0) + 1;

            processed++;
        }

        const bkey = U(bname);

        if (!bname || !D[bkey]) {
            alert(
                'Block "' + bname +
                '" is not in the Excel list. Stopped.'
            );
            return;
        }

        if (!processed) {
            alert(
                "No job card entries detected. Verify the report before continuing."
            );
            return;
        }

        const L = D[bkey];
        const LU = L.map(U);

        const bad = Object.keys(cnt)
            .filter(k => !LU.includes(k));

        if (bad.length) {
            alert(
                "Spelling mismatch in portal (not in Excel): " +
                bad.join(", ") +
                ". Check spelling. Stopped."
            );
            return;
        }

        let tot = 0;

        const reportRows = L.map((g, i) => {

            const v = cnt[U(g)] || 0;

            tot += v;

            return {
                serial: i + 1,
                gp: g,
                count: v
            };
        });

        const body = reportRows.map(r => `
            <tr class="${r.count === 0 ? "zero" : ""}">
                <td>${r.serial}</td>
                <td>${e(r.gp)}</td>
                <td>${r.count}</td>
            </tr>
        `).join("");

        // Reuse the report window if opened by bookmarklet.
        let w = window.demandReportWindow;

        if (!w || w.closed) {
            w = window.open("", "_blank");
        }

        let overlay = null;
        let doc;

        // Mobile fallback when pop-ups are blocked.
        if (!w) {

            w = window;
            doc = document;

            document.getElementById("demandOverlay")?.remove();

            overlay = document.createElement("div");
            overlay.id = "demandOverlay";

            overlay.style.cssText =
                "position:fixed;inset:0;" +
                "background:white;color:black;" +
                "z-index:2147483647;" +
                "overflow:auto;padding:12px;";

            document.body.appendChild(overlay);

        } else {

            doc = w.document;

            doc.open();

            doc.write(
                '<!doctype html><html><head>' +
                '<meta charset="utf-8">' +
                '<meta name="viewport" content="width=device-width, initial-scale=1">' +
                '<title>Job Cards Demanded</title>' +
                '</head><body></body></html>'
            );

            doc.close();
        }

        const root = overlay || doc.body;

        root.innerHTML = `
            <style>

                #demandReport {
                    font-family: Arial, sans-serif;
                    color: #111;
                    background: white;
                    padding: 8px;
                }

                #demandReport h2 {
                    text-align: center;
                    font-size: 20px;
                    margin: 8px 0;
                }

                #demandReport h3 {
                    text-align: center;
                    font-size: 16px;
                    margin: 8px 0 16px;
                }

                #demandReport .summary {
                    background: #eef6ff;
                    padding: 12px;
                    border-radius: 6px;
                    margin-bottom: 12px;
                    text-align: center;
                }

                #demandReport .summary strong {
                    font-size: 26px;
                    display: block;
                    margin-top: 4px;
                }

                #demandReport .buttons {
                    text-align: center;
                    margin-bottom: 12px;
                }

                #demandReport button {
                    background: #1769aa;
                    color: white;
                    border: 0;
                    padding: 12px 14px;
                    margin: 4px;
                    border-radius: 5px;
                    font-size: 14px;
                    cursor: pointer;
                }

                #demandReport table {
                    border-collapse: collapse;
                    width: 100%;
                    font-size: 13px;
                }

                #demandReport th,
                #demandReport td {
                    border: 1px solid #666;
                    padding: 7px 5px;
                    overflow-wrap: anywhere;
                }

                #demandReport th {
                    background: #8ecbff;
                    color: black;
                    text-align: center;
                }

                #demandReport td:first-child,
                #demandReport td:last-child {
                    text-align: center;
                }

                #demandReport .zero td {
                    background: #fce8e8;
                    color: #a00000;
                }

                #demandReport .total td {
                    font-weight: bold;
                    background: #eef6ff;
                }

                #demandReport #demandMsg {
                    text-align: center;
                    font-size: 13px;
                    color: #0a7d2c;
                    margin: 8px;
                }

                @page {
                    size: A4 portrait;
                    margin: 8mm;
                }

                @media print {
                    #demandReport .buttons {
                        display: none;
                    }

                    #demandReport {
                        print-color-adjust: exact;
                        -webkit-print-color-adjust: exact;
                    }
                }

            </style>

            <div id="demandReport">

                <h2>DWMA :: MARKAPURAM</h2>

                <h3>Job Cards Demanded - Block: ${e(bname)}</h3>

                <div class="summary">
                    Total Job Cards Demanded
                    <strong>${tot.toLocaleString("en-IN")}</strong>
                    ${L.length} Gram Panchayats
                </div>

                <div class="buttons">

                    <button id="demandCopy">
                        Copy Job Cards Column
                    </button>

                    <button id="demandPrint">
                        Print / PDF
                    </button>

                    ${overlay
                        ? '<button id="demandClose">Close</button>'
                        : ""}

                </div>

                <div id="demandMsg"></div>

                <table>
                    <thead>
                        <tr>
                            <th>Sl.No.</th>
                            <th>Panchayat Name</th>
                            <th>No of Job Cards Demanded</th>
                        </tr>
                    </thead>

                    <tbody>
                        ${body}

                        <tr class="total">
                            <td></td>
                            <td>Total</td>
                            <td>${tot}</td>
                        </tr>
                    </tbody>
                </table>

            </div>
        `;

        const vals = reportRows
            .map(r => r.count)
            .join("\n");

        const msg = doc.getElementById("demandMsg");

        // Clipboard support for mobile and desktop.
        doc.getElementById("demandCopy").onclick = async () => {

            let ok = false;

            try {

                if (w.navigator.clipboard?.writeText) {
                    await w.navigator.clipboard.writeText(vals);
                    ok = true;
                }

            } catch (error) {
                ok = false;
            }

            if (!ok) {

                const ta = doc.createElement("textarea");

                ta.value = vals;

                ta.style.cssText =
                    "position:fixed;top:0;left:0;" +
                    "width:1px;height:1px;opacity:0;";

                root.appendChild(ta);

                ta.focus();
                ta.select();
                ta.setSelectionRange(0, vals.length);

                try {
                    ok = doc.execCommand("copy");
                } catch (error) {
                    ok = false;
                }

                ta.remove();
            }

            if (ok) {

                msg.textContent =
                    "Copied successfully! Paste into Excel.";

            } else {

                msg.textContent =
                    "Automatic copy unavailable. Select and copy below.";

                const old = doc.getElementById("demandManualCopy");
                if (old) old.remove();

                const manual = doc.createElement("textarea");

                manual.id = "demandManualCopy";
                manual.value = vals;
                manual.readOnly = true;

                manual.style.cssText =
                    "width:95%;height:180px;" +
                    "font-size:16px;margin:8px;";

                msg.after(manual);

                manual.focus();
                manual.select();
            }
        };

        doc.getElementById("demandPrint").onclick = () => {
            w.print();
        };

        if (overlay) {
            doc.getElementById("demandClose").onclick = () => {
                overlay.remove();
            };
        }

    } catch (error) {

        alert("Demand Report Error: " + error.message);

    }

})();
