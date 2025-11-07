/**
 * Web App endpoint (Deploy → New deployment → type: Web App → Anyone with the link)
 * Accepts JSON via POST, writes to a Google Sheet, and emails a notification.
 */
function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.openById('<<REPLACE_WITH_SHEET_ID>>'); // TODO: put your Sheet ID
    var sh = ss.getSheetByName('Leads') || ss.insertSheet('Leads');
    if (sh.getLastRow() === 0) {
      sh.appendRow(['Timestamp','Name','Email','Phone','Company','Steam','Message']);
    }
    sh.appendRow([new Date(), data.name || '', data.email || '', data.phone || '', data.company || '', data.steam || '', data.message || '']);
    // Send email
    MailApp.sendEmail({
      to: 'daniel0905@gmail.com',
      subject: '新網站表單：' + (data.name || '未填姓名'),
      htmlBody: '<p>姓名：' + (data.name||'') + '</p>' +
                '<p>Email：' + (data.email||'') + '</p>' +
                '<p>電話：' + (data.phone||'') + '</p>' +
                '<p>公司：' + (data.company||'') + '</p>' +
                '<p>蒸汽需求：' + (data.steam||'') + '</p>' +
                '<p>訊息：' + (data.message||'') + '</p>' +
                '<p>時間：' + new Date() + '</p>'
    });
    return ContentService.createTextOutput(JSON.stringify({ok:true})).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ok:false,error:String(err)})).setMimeType(ContentService.MimeType.JSON);
  }
}
