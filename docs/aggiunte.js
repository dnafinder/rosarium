// Blocchi aggiunti a mano, fuori da data.js (che si rigenera dal DOCX con strumenti/estrai.py).
// Vanno aggiunti anche al DOCX sorgente; DOPO dice dopo quale blocco di data.js si inseriscono.
Object.assign(BLOCKS, {
  '469a': { p: '<p class="c"><span class="b red h">Christus vincit, Christus regnat, Christus ímperat.</span></p>' },
  '469b': { p: '<p class="c"><span class="i teal h">Cristo vince, Cristo regna, Cristo impera.</span></p>' },
});
const DOPO = { 469: ['469a', '469b'] };

// Clausola del mistero da inserire nell'Ave Maria, dopo «Jesus»: la ricavo dal titolo di ogni mistero (blocchi 159…203).
// Chiave = blocco del mistero; la = latino, il resto = lingua accanto. Si legge in sequenza(): [118, 0, 2, blocco].
const CLAUSOLE = {
  159: { la: 'quem, Virgo, concepísti.', it: 'che Tu, o Vergine, concepisti.', en: 'whom thou, O Virgin, didst conceive.', fr: 'que vous, ô Vierge, avez conçu.', es: 'que, oh Virgen, concebiste.', de: 'den du, o Jungfrau, empfangen hast.' },
  161: { la: 'quem, Virgo, visitándo Elísabeth portásti.', it: 'che Tu, o Vergine, portasti visitando Elisabetta.', en: 'whom thou, O Virgin, didst carry when visiting Elizabeth.', fr: 'que vous, ô Vierge, avez porté en visitant Élisabeth.', es: 'que, oh Virgen, llevaste a visitar a Isabel.', de: 'den du, o Jungfrau, zu Elisabeth getragen hast.' },
  164: { la: 'quem, Virgo, genuísti.', it: 'che Tu, o Vergine, generasti.', en: 'whom thou, O Virgin, didst bring forth.', fr: 'que vous, ô Vierge, avez engendré.', es: 'que, oh Virgen, engendraste.', de: 'den du, o Jungfrau, geboren hast.' },
  166: { la: 'quem, Virgo, in Templo præsentásti.', it: 'che Tu, o Vergine, presentasti al Tempio.', en: 'whom thou, O Virgin, didst present in the Temple.', fr: 'que vous, ô Vierge, avez présenté au Temple.', es: 'que, oh Virgen, presentaste en el Templo.', de: 'den du, o Jungfrau, im Tempel dargestellt hast.' },
  169: { la: 'quem, Virgo, in Templo invenísti.', it: 'che Tu, o Vergine, ritrovasti nel Tempio.', en: 'whom thou, O Virgin, didst find in the Temple.', fr: 'que vous, ô Vierge, avez retrouvé au Temple.', es: 'que, oh Virgen, encontraste en el Templo.', de: 'den du, o Jungfrau, im Tempel wiedergefunden hast.' },
  176: { la: 'qui sánguinem sudávit.', it: 'che sudò sangue.', en: 'who sweated blood.', fr: 'qui a sué sang.', es: 'que sudó sangre.', de: 'der Blut geschwitzt hat.' },
  178: { la: 'qui flagellátus est.', it: 'che fu flagellato.', en: 'who was scourged.', fr: 'qui a été flagellé.', es: 'que fue azotado.', de: 'der gegeißelt wurde.' },
  181: { la: 'qui spinis coronátus est.', it: 'che fu coronato di spine.', en: 'who was crowned with thorns.', fr: 'qui a été couronné d’épines.', es: 'que fue coronado de espinas.', de: 'der mit Dornen gekrönt wurde.' },
  183: { la: 'qui crucem bajulávit.', it: 'che portò la croce.', en: 'who carried the cross.', fr: 'qui a porté la croix.', es: 'que llevó la cruz.', de: 'der das Kreuz getragen hat.' },
  186: { la: 'qui crucifíxus est.', it: 'che fu crocifisso.', en: 'who was crucified.', fr: 'qui a été crucifié.', es: 'que fue crucificado.', de: 'der gekreuzigt wurde.' },
  193: { la: 'qui a mórtuis resurréxit.', it: 'che risuscitò dai morti.', en: 'who rose from the dead.', fr: 'qui est ressuscité d’entre les morts.', es: 'que resucitó de entre los muertos.', de: 'der von den Toten auferstanden ist.' },
  195: { la: 'qui in cælum ascéndit.', it: 'che salì al cielo.', en: 'who ascended into heaven.', fr: 'qui est monté au ciel.', es: 'que subió al cielo.', de: 'der in den Himmel aufgefahren ist.' },
  198: { la: 'qui Spíritum Sanctum misit.', it: 'che mandò lo Spirito Santo.', en: 'who sent the Holy Ghost.', fr: 'qui a envoyé le Saint-Esprit.', es: 'que envió el Espíritu Santo.', de: 'der den Heiligen Geist gesandt hat.' },
  200: { la: 'qui te assúmpsit.', it: 'che Ti assunse in cielo.', en: 'who assumed thee into heaven.', fr: 'qui vous a assumée au ciel.', es: 'que te asumió en el cielo.', de: 'der dich in den Himmel aufgenommen hat.' },
  203: { la: 'qui te in cælis coronávit.', it: 'che Ti incoronò nei cieli.', en: 'who crowned thee in heaven.', fr: 'qui vous a couronnée dans les cieux.', es: 'que te coronó en los cielos.', de: 'der dich im Himmel gekrönt hat.' }
};
