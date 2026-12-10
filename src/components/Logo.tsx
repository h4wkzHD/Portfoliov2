/**
 * Logotype : « DYLAN » + « HACQUARD ». Les deux moitiés se rejoignent à l'arrivée sur la page ;
 * le nom porte un reflet bleu qui glisse en continu. Au survol, le mot s'espace légèrement.
 */
export function Logo({ size = "text-[15px] sm:text-[17px]" }: { size?: string }) {
  return (
    <span className={`wordmark group inline-flex select-none items-baseline gap-[0.5em] font-medium leading-none ${size}`} aria-label="Dylan Hacquard">
      <span aria-hidden className="wordmark-left text-white">DYLAN</span>
      <span aria-hidden className="wordmark-right wordmark-sheen">HACQUARD</span>
    </span>
  );
}
