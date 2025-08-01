function gerarPayloadPix(chave, nome, cidade, valor) {
  function campo(id, valor) {
    const len = valor.length.toString().padStart(2, '0');
    return id + len + valor;
  }

  const gui = campo('00', 'br.gov.bcb.pix');
  const chaveCampo = campo('01', chave);
  const merchantInfo = campo('26', gui + chaveCampo);

  const mcc = campo('52', '0000');
  const currency = campo('53', '986');
  const amount = valor > 0 ? campo('54', valor.toFixed(2)) : '';
  const country = campo('58', 'BR');
  const merchantName = campo('59', nome.toUpperCase().slice(0, 25));
  const merchantCity = campo('60', cidade.toUpperCase());
  const txid = campo('05', '*');
  const additionalData = campo('62', txid);

  let payloadSemCRC = campo('00', '01') + campo('01', '12') + merchantInfo + mcc + currency + amount + country + merchantName + merchantCity + additionalData + '63' + '04';

  function crc16(payload) {
    let crc = 0xFFFF;
    for (let i = 0; i < payload.length; i++) {
      crc ^= payload.charCodeAt(i) << 8;
      for (let j = 0; j < 8; j++) {
        if ((crc & 0x8000) !== 0) crc = (crc << 1) ^ 0x1021;
        else crc <<= 1;
        crc &= 0xFFFF;
      }
    }
    return crc.toString(16).toUpperCase().padStart(4, '0');
  }

  const checksum = crc16(payloadSemCRC);
  return payloadSemCRC + checksum;
}
