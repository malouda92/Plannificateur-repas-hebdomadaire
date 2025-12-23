class CustomFooter extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' })
    this.shadowRoot.innerHTML = `
            <style>
                footer {
                    transition: all 0.3s ease;
                }
                .social-link:hover {
                    color: #4F46E5;
                    transform: translateY(-2px);
                }
            </style>
            <footer class="bg-white border-t border-gray-200 mt-12">
                <div class="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                    <div class="md:flex md:items-center md:justify-between">
                        <div class="flex justify-center md:order-2 space-x-6">
                            <a href="#" class="social-link text-gray-400 hover:text-primary">
                                <i data-feather="facebook" class="w-5 h-5"></i>
                            </a>
                            <a href="#" class="social-link text-gray-400 hover:text-primary">
                                <i data-feather="instagram" class="w-5 h-5"></i>
                            </a>
                            <a href="#" class="social-link text-gray-400 hover:text-primary">
                                <i data-feather="twitter" class="w-5 h-5"></i>
                            </a>
                            <a href="#" class="social-link text-gray-400 hover:text-primary">
                                <i data-feather="github" class="w-5 h-5"></i>
                            </a>
                        </div>
                        <div class="mt-8 md:mt-0 md:order-1">
                            <p class="text-center text-base text-gray-500">
                                &copy; ${new Date().getFullYear()} Lova&Landy. All rights reserved.
                            </p>
                        </div>
                    </div>
                </div>
            </footer>
        `
  }
}

customElements.define('custom-footer', CustomFooter)
