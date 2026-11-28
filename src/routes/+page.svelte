<script>
    import Navbar from '$lib/components/NavPille.svelte';
    import Projects from '$lib/sections/Projects.svelte';
    import TextCenter from '$lib/sections/TextCenter.svelte';
    import AboutMe from '$lib/sections/AboutMe.svelte';
    import ImageWall from '$lib/sections/ImageWall.svelte';
    import FooterBrief from '$lib/footer/FooterBrief.svelte';
    import Experience from '$lib/sections/Experience.svelte';
    import Kassette from '$lib/sections/Kassette.svelte';
    import HeroStory from '$lib/hero/HeroD.svelte';
    import SkillsStory from '$lib/sections/SkillsStory.svelte';
    import WIP from '$lib/sections/WIP.svelte';
    import Scrapbook from '$lib/sections/Scrapbook.svelte';
</script>
 
<div class="demo-container">
    <Navbar />
    <HeroStory />
    <SkillsStory />
    <ImageWall text="Trust me with your websites" />
    <div id="uber-mich">
      <AboutMe />
    </div>
    <Kassette />
    <Experience />
    <!-- <TextCenter /> -->
    <Scrapbook />
    <div id="meine-arbeiten">
    <Projects />
    </div>
    <WIP />
    <div id="kontakt">
      <FooterBrief />
    </div>

</div>

<style>
</style>