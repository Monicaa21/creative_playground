<div class="pc clay">
  <div class="pc-avatar clay clay-circle clay-accent">🦊</div>

  <div class="pc-name">
    <h2>Monica Irene</h2>
    <p class="muted">UI Designer · Jakarta</p>
  </div>

  <p class="pc-bio">
    I create designs that are soft, colorful, and make people want to press the button.
  </p>

  <ul class="pc-stats">
    <li class="clay clay-sm clay-inset"><strong>128</strong><span>Posts</span></li>
    <li class="clay clay-sm clay-inset"><strong>4,2k</strong><span>Followers</span></li>
    <li class="clay clay-sm clay-inset"><strong>12k</strong><span>Like</span></li>
  </ul>

  <div class="pc-actions">
    <button type="button" class="clay clay-btn clay-primary">Follow</button>
    <button type="button" class="clay clay-btn">Message</button>
  </div>
</div>

<style>
  .pc {
    display: grid;
    justify-items: center;
    gap: 1.1rem;
    max-width: 22rem;
    margin-inline: auto;
    padding: 2rem;
    text-align: center;
    padding: clamp(1.25rem, 5vw, 2rem);
  }

  .pc-avatar {
    width: 6rem;
    height: 6rem;
    display: grid;
    place-items: center;
    font-size: 3rem;
  }

  .pc-bio {
    font-size: 0.95rem;
    opacity: 0.85;
  }

  .pc-stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0.8rem;
    width: 100%;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .pc-stats li {
    display: grid;
    padding: 0.7rem 0.3rem;
  }

  .pc-stats strong {
    font-family: var(--header);
    font-size: 1.2rem;
  }
  
  .pc-stats span {
    font-size: 0.75rem;
    opacity: 0.7;
  }
  
  .pc-actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 1rem;
  }
</style>
